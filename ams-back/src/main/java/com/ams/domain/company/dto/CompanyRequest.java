package com.ams.domain.company.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 회사 생성/수정 요청 DTO
 */
@Getter
@Setter
@NoArgsConstructor
public class CompanyRequest {
    
    @NotBlank(message = "회사명은 필수입니다")
    @Size(max = 100, message = "회사명은 100자 이하여야 합니다")
    private String companyNm;
    
    @NotBlank(message = "회사 코드는 필수입니다")
    @Size(max = 50, message = "회사 코드는 50자 이하여야 합니다")
    @Pattern(regexp = "^[A-Z0-9_]+$", message = "회사 코드는 대문자, 숫자, 언더스코어만 사용 가능합니다")
    private String companyCd;
    
    @Size(max = 255, message = "주소는 255자 이하여야 합니다")
    private String companyAddr;
    
    @Size(max = 20, message = "전화번호는 20자 이하여야 합니다")
    private String companyPhone;
    
    @Size(max = 255, message = "이메일은 255자 이하여야 합니다")
    private String companyEmail;
    
    private Boolean isActive;
}
