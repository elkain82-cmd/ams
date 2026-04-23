package com.ams.global.security.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 현재 로그인한 사용자 정보를 담는 DTO
 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserPrincipal {
    
    private String userId;
    private String userNm;
    private Long companyId;
    private String companyNm;
    private Long deptId;
    private String deptNm;
}
