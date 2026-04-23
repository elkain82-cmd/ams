package com.ams.domain.position.domain;

import com.ams.global.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

/**
 * 직위 엔티티
 * 회사별 직위 관리 (등급별 그룹핑 가능)
 */
@Entity
@Table(name = "TBL_POSITION")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Position extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "POS_ID")
    private Long posId;
    
    @Column(name = "COMPANY_ID", nullable = false)
    private Long companyId;
    
    @Column(name = "POS_NM", nullable = false, length = 50)
    private String posNm;
    
    @Column(name = "POS_LVL", nullable = false)
    private Integer posLvl;
    
    /**
     * 직위 정보 수정
     */
    public void update(String posNm, Integer posLvl) {
        this.posNm = posNm;
        this.posLvl = posLvl;
    }
}

