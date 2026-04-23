package com.ams.domain.company.domain;

import com.ams.global.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

/**
 * 회사/법인 엔티티
 */
@Entity
@Table(name = "TBL_COMPANY")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Company extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "COMPANY_ID")
    private Long companyId;
    
    @Column(name = "COMPANY_NM", nullable = false, length = 100)
    private String companyNm;
    
    @Column(name = "COMPANY_CD", nullable = false, unique = true, length = 50)
    private String companyCd;
    
    @Column(name = "COMPANY_ADDR", length = 255)
    private String companyAddr;
    
    @Column(name = "COMPANY_PHONE", length = 20)
    private String companyPhone;
    
    @Column(name = "COMPANY_EMAIL", length = 255)
    private String companyEmail;
    
    @Builder.Default
    @Column(name = "IS_ACTIVE", nullable = false)
    private Boolean isActive = true;
    
    /**
     * 회사 정보 수정
     */
    public void update(
            String companyNm,
            String companyCd,
            String companyAddr,
            String companyPhone,
            String companyEmail,
            Boolean isActive) {
        if (companyNm != null && !companyNm.trim().isEmpty()) {
            this.companyNm = companyNm;
        }
        if (companyCd != null && !companyCd.trim().isEmpty()) {
            this.companyCd = companyCd;
        }
        if (companyAddr != null) {
            this.companyAddr = companyAddr;
        }
        if (companyPhone != null) {
            this.companyPhone = companyPhone;
        }
        if (companyEmail != null) {
            this.companyEmail = companyEmail;
        }
        if (isActive != null) {
            this.isActive = isActive;
        }
    }
    
    /**
     * 활성화/비활성화
     */
    public void activate() {
        this.isActive = true;
    }
    
    public void deactivate() {
        this.isActive = false;
    }
}
