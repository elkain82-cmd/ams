package com.ams.domain.user.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * 사용자 생성 요청 DTO
 */
@Getter
@NoArgsConstructor
public class CreateUserRequest {
    
    @NotBlank(message = "로그인 ID는 필수입니다.")
    @Size(max = 50, message = "로그인 ID는 50자 이하여야 합니다.")
    private String loginId;
    
    private String password; // 비밀번호가 없으면 기본 비밀번호 사용
    
    @NotBlank(message = "이름은 필수입니다.")
    @Size(max = 100, message = "이름은 100자 이하여야 합니다.")
    private String userNm;
    
    private String userEmail;
    
    private String userPhone;
    
    private String userHp;
    
    private String empNo;
    
    private String profileImgUrl;
    
    private Long deptId;
    
    private Long positionId;
    
    private Long workTypeId;
    
    private Long dutyId;
    
    private LocalDate joinDate;
    
    private LocalDate birthDate;
    
    private String postCd;
    
    private String addr;
    
    private String addrDtl;
    
    private String resignReason;
    
    private String otherInfo;
    
    private String calendarType; // "SOLAR" or "LUNAR"
    
    private String userStatusCd; // "ACTIVE", "INACTIVE", "RESIGNED"
}
