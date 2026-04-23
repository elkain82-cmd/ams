package com.ams.global.security.jwt;

import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.Authentication;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * JWT 토큰 생성 및 검증 테스트
 * TDD 접근: 테스트 먼저 작성 후 구현 수정
 */
class JwtTokenProviderTest {

    private JwtTokenProvider jwtTokenProvider;
    private JwtProperties jwtProperties;

    @BeforeEach
    void setUp() {
        // Given: JWT 설정 초기화
        jwtProperties = new JwtProperties();
        jwtProperties.setSecret("test-secret-key-for-jwt-token-generation-must-be-at-least-256-bits-long-for-hs512");
        jwtProperties.setAccessTokenValidityInMilliseconds(900000L); // 15분
        jwtProperties.setRefreshTokenValidityInMilliseconds(604800000L); // 7일
        
        jwtTokenProvider = new JwtTokenProvider(jwtProperties);
        jwtTokenProvider.init();
    }

    @Test
    @DisplayName("Access Token 생성 - subject, userId, companyId, roles를 포함해야 함")
    void generateAccessToken_ShouldContainAllClaims() {
        // Given
        Long userId = 1L;
        Long companyId = 100L;
        String loginId = "testuser";
        List<String> roles = List.of("ROLE_USER", "ROLE_ADMIN");

        // When
        String token = jwtTokenProvider.generateAccessToken(userId, companyId, loginId, roles);

        // Then
        assertThat(token).isNotNull();
        assertThat(token).isNotEmpty();
        
        // Claims 검증
        Claims claims = jwtTokenProvider.parseClaims(token);
        assertThat(claims.getSubject()).isEqualTo(loginId);
        assertThat(claims.get("userId", Long.class)).isEqualTo(userId);
        assertThat(claims.get("companyId", Long.class)).isEqualTo(companyId);
        assertThat(claims.get("loginId", String.class)).isEqualTo(loginId);
        assertThat(claims.get("roles", List.class)).containsExactlyElementsOf(roles);
        assertThat(claims.getIssuedAt()).isNotNull();
        assertThat(claims.getExpiration()).isNotNull();
    }

    @Test
    @DisplayName("Refresh Token 생성 - subject와 userId를 포함해야 함")
    void generateRefreshToken_ShouldContainUserIdClaim() {
        // Given
        String userId = "1";

        // When
        String token = jwtTokenProvider.generateRefreshToken(userId);

        // Then
        assertThat(token).isNotNull();
        assertThat(token).isNotEmpty();
        
        // Claims 검증
        Claims claims = jwtTokenProvider.parseClaims(token);
        assertThat(claims.getSubject()).isEqualTo(userId);
        assertThat(claims.get("userId", String.class)).isEqualTo(userId);
        assertThat(claims.getIssuedAt()).isNotNull();
        assertThat(claims.getExpiration()).isNotNull();
    }

    @Test
    @DisplayName("유효한 토큰 검증 - true를 반환해야 함")
    void validateToken_WithValidToken_ShouldReturnTrue() {
        // Given
        Long userId = 1L;
        Long companyId = 100L;
        String loginId = "testuser";
        List<String> roles = List.of("ROLE_USER");
        String token = jwtTokenProvider.generateAccessToken(userId, companyId, loginId, roles);

        // When
        boolean isValid = jwtTokenProvider.validateToken(token);

        // Then
        assertThat(isValid).isTrue();
    }

    @Test
    @DisplayName("잘못된 형식의 토큰 검증 - false를 반환해야 함")
    void validateToken_WithInvalidToken_ShouldReturnFalse() {
        // Given
        String invalidToken = "invalid.token.format";

        // When
        boolean isValid = jwtTokenProvider.validateToken(invalidToken);

        // Then
        assertThat(isValid).isFalse();
    }

    @Test
    @DisplayName("토큰에서 Authentication 객체 추출 - 올바른 권한을 포함해야 함")
    void getAuthentication_ShouldReturnAuthenticationWithAuthorities() {
        // Given
        Long userId = 1L;
        Long companyId = 100L;
        String loginId = "testuser";
        List<String> roles = List.of("ROLE_USER", "ROLE_ADMIN");
        String token = jwtTokenProvider.generateAccessToken(userId, companyId, loginId, roles);

        // When
        Authentication authentication = jwtTokenProvider.getAuthentication(token);

        // Then
        assertThat(authentication).isNotNull();
        assertThat(authentication.getPrincipal()).isEqualTo(loginId);
        assertThat(authentication.getAuthorities()).hasSize(2);
        assertThat(authentication.getAuthorities())
            .extracting("authority")
            .containsExactlyInAnyOrder("ROLE_USER", "ROLE_ADMIN");
    }

    @Test
    @DisplayName("토큰에서 Claims 파싱 - 모든 클레임을 정확히 추출해야 함")
    void parseClaims_ShouldExtractAllClaims() {
        // Given
        Long userId = 1L;
        Long companyId = 100L;
        String loginId = "testuser";
        List<String> roles = List.of("ROLE_USER");
        String token = jwtTokenProvider.generateAccessToken(userId, companyId, loginId, roles);

        // When
        Claims claims = jwtTokenProvider.parseClaims(token);

        // Then
        assertThat(claims).isNotNull();
        assertThat(claims.getSubject()).isEqualTo(loginId);
        assertThat(claims.get("userId", Long.class)).isEqualTo(1L);
        assertThat(claims.get("companyId", Long.class)).isEqualTo(100L);
        assertThat(claims.get("loginId", String.class)).isEqualTo(loginId);
    }
}


