package com.ams.domain.auth.application;

import com.ams.domain.auth.domain.RefreshToken;
import com.ams.domain.auth.dto.LoginRequest;
import com.ams.domain.auth.dto.TokenResponse;
import com.ams.domain.auth.repository.RefreshTokenRepository;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.repository.UserRepository;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.position.repository.PositionRepository;
import com.ams.global.exception.BusinessException;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.security.jwt.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;

/**
 * 인증 서비스
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthService {
    
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;
    private final DepartmentQueryPort departmentQueryPort;
    private final PositionRepository positionRepository;
    
    /**
     * 로그인
     */
    @Transactional
    public TokenResponse login(LoginRequest request) {
        // 사용자 조회
        User user = userRepository.findByUserId(request.getUserId())
            .orElseThrow(() -> new BusinessException(BaseResponseCode.INVALID_CREDENTIALS));
        
        // 비밀번호 검증
        if (!passwordEncoder.matches(request.getPassword(), user.getLoginPwd())) {
            throw new BusinessException(BaseResponseCode.INVALID_CREDENTIALS);
        }
        
        // 사용자 상태 확인
        if (!"ACTIVE".equals(user.getUserStatusCd())) {
            throw new BusinessException(BaseResponseCode.USER_INACTIVE);
        }
        
        // 토큰 생성
        String accessToken = jwtTokenProvider.generateAccessToken(
            user.getId(),
            user.getCompanyId(),
            user.getUserId(),
            Collections.singletonList("ROLE_USER")
        );
        
        String refreshTokenValue = jwtTokenProvider.generateRefreshToken(user.getUserId());
        
        // 리프레시 토큰 저장 (USER_ID = 로그인 ID)
        RefreshToken refreshToken = RefreshToken.builder()
            .userId(user.getUserId())
            .token(refreshTokenValue)
            .expiresAt(LocalDateTime.now().plusDays(7))
            .saveDate(LocalDateTime.now())
            .build();
        
        refreshTokenRepository.deleteByUserId(user.getUserId());
        refreshTokenRepository.save(refreshToken);
        
        log.info("User logged in: {}", user.getUserId());
        
        // 부서명 조회 (에러 발생 시 null로 처리)
        String departmentName = null;
        try {
            if (user.getDeptId() != null) {
                departmentName = departmentQueryPort.findById(user.getDeptId())
                        .map(dept -> dept.getDeptNm())
                        .orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to fetch department name for user {}: {}", user.getId(), e.getMessage());
        }
        
        // 직위명 조회 (에러 발생 시 null로 처리)
        String positionName = null;
        try {
            if (user.getPositionId() != null) {
                positionName = positionRepository.findById(user.getPositionId())
                        .map(position -> position.getPosNm())
                        .orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to fetch position name for user {}: {}", user.getId(), e.getMessage());
        }
        
        return TokenResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshTokenValue)
            .id(user.getId())
            .userId(user.getUserId())
            .userName(user.getUserNm())
            .email(user.getUserEmail())
            .departmentName(departmentName)
            .positionName(positionName)
            .build();
    }
    
    /**
     * 로그아웃
     */
    @Transactional
    public String logout(String userId) {
        refreshTokenRepository.deleteByUserId(userId);
        log.info("User logged out: {}", userId);
        return "로그아웃완료";
    }
    
    /**
     * 토큰 재발급
     */
    @Transactional
    public TokenResponse refresh(String refreshTokenValue) {
        // 리프레시 토큰 조회
        RefreshToken refreshToken = refreshTokenRepository.findByToken(refreshTokenValue)
            .orElseThrow(() -> new BusinessException(BaseResponseCode.REFRESH_TOKEN_NOT_FOUND));
        
        // 만료 확인
        if (refreshToken.isExpired()) {
            refreshTokenRepository.delete(refreshToken);
            throw new BusinessException(BaseResponseCode.TOKEN_EXPIRED);
        }
        
        // 사용자 조회
        User user = userRepository.findByUserId(refreshToken.getUserId())
            .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));
        
        // 새 액세스 토큰 생성 (id: PK, userId: 로그인 ID)
        String accessToken = jwtTokenProvider.generateAccessToken(
            user.getId(),
            user.getCompanyId(),
            user.getUserId(),
            Collections.singletonList("ROLE_USER")
        );
        
        // 부서명 조회 (에러 발생 시 null로 처리)
        String departmentName = null;
        try {
            if (user.getDeptId() != null) {
                departmentName = departmentQueryPort.findById(user.getDeptId())
                        .map(dept -> dept.getDeptNm())
                        .orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to fetch department name for user {}: {}", user.getId(), e.getMessage());
        }
        
        // 직위명 조회 (에러 발생 시 null로 처리)
        String positionName = null;
        try {
            if (user.getPositionId() != null) {
                positionName = positionRepository.findById(user.getPositionId())
                        .map(position -> position.getPosNm())
                        .orElse(null);
            }
        } catch (Exception e) {
            log.warn("Failed to fetch position name for user {}: {}", user.getId(), e.getMessage());
        }
        
        return TokenResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshTokenValue)
            .id(user.getId())
            .userId(user.getUserId())
            .userName(user.getUserNm())
            .email(user.getUserEmail())
            .departmentName(departmentName)
            .positionName(positionName)
            .build();
    }
}

