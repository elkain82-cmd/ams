package com.ams.domain.company.dto;

import com.ams.domain.company.domain.Company;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

/**
 * 회사 응답 DTO
 */
@Getter
@Builder
public class CompanyResponse {
    
    private Long companyId;
    private String companyNm;
    private String companyCd;
    private String companyAddr;
    private String companyPhone;
    private String companyEmail;
    private Boolean isActive;
    private LocalDateTime saveDate;
    private String saveUser;
    private LocalDateTime updateDate;
    private String updateUser;
    
    public static CompanyResponse from(Company company) {
        return CompanyResponse.builder()
                .companyId(company.getCompanyId())
                .companyNm(company.getCompanyNm())
                .companyCd(company.getCompanyCd())
                .companyAddr(company.getCompanyAddr())
                .companyPhone(company.getCompanyPhone())
                .companyEmail(company.getCompanyEmail())
                .isActive(company.getIsActive())
                .saveDate(company.getSaveDate())
                .saveUser(company.getSaveUser())
                .updateDate(company.getUpdateDate())
                .updateUser(company.getUpdateUser())
                .build();
    }
}
