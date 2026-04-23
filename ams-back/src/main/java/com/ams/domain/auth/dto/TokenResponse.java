package com.ams.domain.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 토큰 응답 DTO
 * id: 내부 PK, userId: 로그인 ID(문자열) - API 경로/쿼리에서 사용
 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TokenResponse {
    
    private String accessToken;
    private String refreshToken;
    private Long id;
    private String userId;  // 로그인 ID
    private String userName;
    private String email;
    private String departmentName;  // 부서명
    private String positionName;     // 직위명
}

