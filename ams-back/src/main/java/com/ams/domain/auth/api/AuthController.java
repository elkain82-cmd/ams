package com.ams.domain.auth.api;

import com.ams.domain.auth.application.AuthService;
import com.ams.domain.auth.dto.LoginRequest;
import com.ams.domain.auth.dto.RefreshTokenRequest;
import com.ams.domain.auth.dto.TokenResponse;
import com.ams.global.common.response.ApiResponse;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.security.jwt.JwtTokenProvider;
import io.jsonwebtoken.Claims;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;

/**
 * 인증 API Controller
 */
@Slf4j
@Tag(name = "Auth", description = "인증 API")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    
    private final AuthService authService;
    private final JwtTokenProvider jwtTokenProvider;
    
    @Operation(summary = "로그인", description = "사용자 ID와 비밀번호로 로그인합니다.")
    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(authService.login(request)));
    }
    
    @Operation(summary = "로그아웃", description = "현재 사용자를 로그아웃합니다. 토큰이 만료되어도 로그아웃 처리됩니다.")
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse> logout(HttpServletRequest request, Authentication authentication) {
        String userId = null;
        
        if (authentication != null && authentication.isAuthenticated() && authentication.getName() != null) {
            userId = authentication.getName();
        }
        
        if (userId == null) {
            String token = resolveToken(request);
            if (StringUtils.hasText(token)) {
                try {
                    Claims claims = jwtTokenProvider.parseClaims(token);
                    userId = claims.get("loginId", String.class);
                } catch (Exception e) {
                    log.debug("Failed to parse loginId from token: {}", e.getMessage());
                }
            }
        }
        
        if (userId != null) {
            authService.logout(userId);
            log.info("User {} logged out successfully", userId);
        } else {
            log.info("Logout request without valid user identification - treating as success");
        }
        
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(BaseResponseCode.OK));
    }
    
    @Operation(summary = "토큰 재발급", description = "리프레시 토큰으로 새 액세스 토큰을 발급받습니다.")
    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(authService.refresh(request.getRefreshToken())));
    }
    
    /**
     * Authorization 헤더에서 Bearer 토큰 추출
     */
    private String resolveToken(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }
}

