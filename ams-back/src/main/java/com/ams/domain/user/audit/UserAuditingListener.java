package com.ams.domain.user.audit;

import com.ams.domain.user.domain.User;
import com.ams.global.security.jwt.JwtTokenProvider;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * User 엔티티 전용 Auditing 리스너
 * 
 * Why: User 엔티티의 SAVE_USER, UPDATE_USER에 login_id를 저장하기 위해
 *      JWT 토큰에서 loginId를 추출하여 설정
 * 
 * 개선사항:
 * - 토큰 만료 시에도 만료된 토큰에서 loginId 추출 시도 (parseClaims는 만료된 토큰도 파싱 가능)
 * - loginId 추출 실패 시 경고 로그 출력하여 문제 감지 가능하도록 개선
 */
@Slf4j
@Component
public class UserAuditingListener {
    
    private final JwtTokenProvider jwtTokenProvider;
    
    public UserAuditingListener(JwtTokenProvider jwtTokenProvider) {
        this.jwtTokenProvider = jwtTokenProvider;
    }
    
    @PrePersist
    public void setSaveUser(User user) {
        String loginId = getCurrentLoginId();
        if (loginId != null) {
            user.setSaveUser(loginId);
        } else {
            log.warn("Failed to extract loginId for SAVE_USER. User ID: {}, Login ID: {}", 
                    user.getId(), user.getUserId());
        }
    }
    
    @PreUpdate
    public void setUpdateUser(User user) {
        String loginId = getCurrentLoginId();
        if (loginId != null) {
            user.setUpdateUser(loginId);
        } else {
            // loginId 추출 실패 시 경고 로그 출력
            // Why: 토큰 만료나 인증 문제를 조기에 감지하기 위해
            log.warn("Failed to extract loginId for UPDATE_USER. User ID: {}, Login ID: {}, " +
                    "Current UPDATE_USER: {}. This may indicate token expiry or authentication issue.", 
                    user.getId(), user.getUserId(), user.getUpdateUser());
            // 기존 updateUser 값 유지 (null로 덮어쓰지 않음)
            // Why: 감사 로그의 무결성을 위해 기존 값을 유지하는 것이 더 안전함
        }
    }
    
    /**
     * 현재 요청의 로그인 ID 조회.
     * 1) JWT 토큰에서 추출 (만료된 토큰도 시도), 2) 실패 시 SecurityContext(principal=loginId)에서 fallback.
     * Why: JWT 파싱/요청 컨텍스트 이슈로 토큰 추출이 실패해도, 필터가 이미 설정한 principal로 update_user 설정 가능.
     * 개선: 만료된 토큰에서도 loginId 추출 시도 (parseClaims는 ExpiredJwtException의 Claims 반환 가능)
     */
    private String getCurrentLoginId() {
        String loginId = extractLoginIdFromToken();
        if (loginId != null) {
            return loginId;
        }
        
        // SecurityContext에서 fallback 시도
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.isAuthenticated() && auth.getPrincipal() != null
                && !"anonymousUser".equals(auth.getPrincipal())) {
            String name = auth.getName();
            if (name != null && !name.isEmpty()) {
                return name;
            }
        }
        
        return null;
    }
    
    /**
     * JWT 토큰에서 loginId 추출
     * 개선: 만료된 토큰에서도 loginId 추출 시도
     * Why: parseClaims()는 ExpiredJwtException 발생 시에도 Claims를 반환하므로,
     *      만료된 토큰에서도 loginId를 추출할 수 있음. 이는 감사 로그의 무결성을 위해 필요함.
     */
    private String extractLoginIdFromToken() {
        try {
            ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            if (attributes == null) {
                return null;
            }
            
            HttpServletRequest request = attributes.getRequest();
            String token = extractToken(request);
            
            if (token == null) {
                return null;
            }
            
            // 먼저 유효한 토큰인지 확인
            if (jwtTokenProvider.validateToken(token)) {
                Claims claims = jwtTokenProvider.parseClaims(token);
                return claims.get("loginId", String.class);
            }
            
            // 토큰이 만료되었거나 유효하지 않은 경우에도 Claims 파싱 시도
            // Why: parseClaims()는 ExpiredJwtException 발생 시에도 Claims를 반환하므로,
            //      만료된 토큰에서도 loginId를 추출할 수 있음
            try {
                Claims claims = jwtTokenProvider.parseClaims(token);
                String loginId = claims.get("loginId", String.class);
                if (loginId != null) {
                    log.debug("Extracted loginId from expired token: {}", loginId);
                    return loginId;
                }
            } catch (ExpiredJwtException e) {
                // ExpiredJwtException의 Claims에서 loginId 추출 시도
                Claims claims = e.getClaims();
                String loginId = claims.get("loginId", String.class);
                if (loginId != null) {
                    log.debug("Extracted loginId from expired token (ExpiredJwtException): {}", loginId);
                    return loginId;
                }
            }
            
        } catch (Exception e) {
            // 예상치 못한 예외는 로그만 남기고 null 반환
            log.debug("Failed to extract loginId from token: {}", e.getMessage());
        }
        
        return null;
    }
    
    /**
     * 요청 헤더에서 JWT 토큰 추출
     */
    private String extractToken(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        
        return null;
    }
}
