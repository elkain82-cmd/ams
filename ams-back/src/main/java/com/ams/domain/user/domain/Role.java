package com.ams.domain.user.domain;

import com.ams.global.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

/**
 * 역할 엔티티
 */
@Entity
@Table(name = "TBL_ROLE")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Role extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ROLE_ID")
    private Long roleId;
    
    @Column(name = "COMPANY_ID", nullable = false)
    private Long companyId;
    
    @Column(name = "ROLE_NM", nullable = false, unique = true, length = 50)
    private String roleNm;
    
    @Column(name = "ROLE_DESC", columnDefinition = "TEXT")
    private String roleDesc;
}

