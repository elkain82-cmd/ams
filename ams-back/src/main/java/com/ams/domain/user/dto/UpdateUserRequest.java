package com.ams.domain.user.dto;

import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * 사용자 수정 요청 DTO
 */
@Getter
@NoArgsConstructor
public class UpdateUserRequest {
    
    @Size(max = 100, message = "이름은 100자 이하여야 합니다.")
    private String userNm;
    
    private String password; // 비밀번호 변경 시에만 전송
    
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
    
    private LocalDate resignDate;
    
    private LocalDate birthDate;
    
    private String postCd;
    
    private String addr;
    
    private String addrDtl;
    
    private String resignReason;
    
    private String otherInfo;
    
    private String calendarType; // "SOLAR" or "LUNAR"
    
    private String userStatusCd; // "ACTIVE", "INACTIVE", "RESIGNED"
}
