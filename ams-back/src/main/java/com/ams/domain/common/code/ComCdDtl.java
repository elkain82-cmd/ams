package com.ams.domain.common.code;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * 공통코드 상세 엔티티 (MES 구조)
 */
@Entity
@Table(name = "TBL_COM_CD_DTL")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@IdClass(ComCdDtl.ComCdDtlId.class)
public class ComCdDtl {
    
    @Id
    @Column(name = "GRP_CD", nullable = false, length = 20)
    private String grpCd;
    
    @Id
    @Column(name = "DTL_CD", nullable = false, length = 20)
    private String dtlCd;
    
    @Column(name = "DTL_NM", nullable = false, length = 30)
    private String dtlNm;
    
    @Column(name = "DTL_NM_EN", length = 50)
    private String dtlNmEn;
    
    @Column(name = "SORT_NO")
    private Integer sortNo;
    
    @Column(name = "ATTR01", length = 30)
    private String attr01;
    
    @Column(name = "ATTR02", length = 30)
    private String attr02;
    
    @Column(name = "ATTR03", length = 30)
    private String attr03;
    
    @Column(name = "ATTR04", length = 30)
    private String attr04;
    
    @Column(name = "ATTR05", length = 30)
    private String attr05;
    
    @Column(name = "USE_YN", nullable = false, columnDefinition = "CHAR(1)")
    @Builder.Default
    private String useYn = "Y";
    
    @Column(name = "REMARKS", length = 200)
    private String remarks;
    
    @Column(name = "SAVE_USER", nullable = false, length = 20)
    private String saveUser;
    
    @Column(name = "SAVE_DATE", nullable = false)
    private LocalDateTime saveDate;
    
    @Column(name = "UPDATE_USER", length = 20)
    private String updateUser;
    
    @Column(name = "UPDATE_DATE")
    private LocalDateTime updateDate;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "GRP_CD", insertable = false, updatable = false)
    private ComCdGrp comCdGrp;
    
    /**
     * 공통코드 상세 정보 수정
     */
    public void update(String dtlNm, String dtlNmEn, Integer sortNo, String useYn, String remarks,
                      String attr01, String attr02, String attr03, String attr04, String attr05) {
        if (dtlNm != null && !dtlNm.trim().isEmpty()) {
            this.dtlNm = dtlNm;
        }
        if (dtlNmEn != null) {
            this.dtlNmEn = dtlNmEn;
        }
        if (sortNo != null) {
            this.sortNo = sortNo;
        }
        if (useYn != null && (useYn.equals("Y") || useYn.equals("N"))) {
            this.useYn = useYn;
        }
        if (remarks != null) {
            this.remarks = remarks;
        }
        if (attr01 != null) {
            this.attr01 = attr01;
        }
        if (attr02 != null) {
            this.attr02 = attr02;
        }
        if (attr03 != null) {
            this.attr03 = attr03;
        }
        if (attr04 != null) {
            this.attr04 = attr04;
        }
        if (attr05 != null) {
            this.attr05 = attr05;
        }
    }
    
    /**
     * 복합 키 클래스
     */
    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @EqualsAndHashCode
    public static class ComCdDtlId implements java.io.Serializable {
        private String grpCd;
        private String dtlCd;
    }
}
