package com.ams.domain.common.code;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * 공통코드 그룹 엔티티 (MES 구조)
 */
@Entity
@Table(name = "TBL_COM_CD_GRP")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class ComCdGrp {
    
    @Id
    @Column(name = "GRP_CD", length = 20)
    private String grpCd;
    
    @Column(name = "GRP_NM", nullable = false, length = 30)
    private String grpNm;
    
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
    
    /**
     * 공통코드 그룹 정보 수정
     */
    public void update(String grpNm, String useYn, String remarks) {
        if (grpNm != null && !grpNm.trim().isEmpty()) {
            this.grpNm = grpNm;
        }
        if (useYn != null && (useYn.equals("Y") || useYn.equals("N"))) {
            this.useYn = useYn;
        }
        if (remarks != null) {
            this.remarks = remarks;
        }
    }
}
