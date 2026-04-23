package com.ams.domain.department.domain;

import com.ams.global.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

/**
 * 부서/조직 엔티티
 * 계층 구조를 가지며, PARENT_ID, DEPTH, PATH로 트리 구조를 표현
 */
@Entity
@Table(name = "TBL_DEPARTMENT")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Department extends BaseEntity {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "DEPT_ID")
    private Long deptId;
    
    @Column(name = "COMPANY_ID", nullable = false)
    private Long companyId;
    
    @Column(name = "PARENT_DEPT_ID")
    private Long parentDeptId;
    
    @Column(name = "MANAGER_ID", length = 20)
    private String managerId;
    
    @Column(name = "DEPT_NM", nullable = false, length = 100)
    private String deptNm;
    
    @Column(name = "DEPT_CD", nullable = false, unique = true, length = 50)
    private String deptCd;
    
    @Column(name = "SORT_ORD", nullable = false)
    @Builder.Default
    private Integer sortOrd = 0;
    
    @Column(name = "DEPTH", nullable = false)
    @Builder.Default
    private Integer depth = 0;
    
    @Column(name = "DEPTH_PATH", length = 500)
    private String depthPath;
    
    /**
     * 부서 정보 수정
     */
    public void update(String deptNm, String deptCd, String managerId, Integer sortOrd) {
        this.deptNm = deptNm;
        this.deptCd = deptCd;
        this.managerId = managerId;
        this.sortOrd = sortOrd;
    }
    
    /**
     * 부모 조직 변경 (조직 이동)
     */
    public void move(Long parentDeptId, int depth, String depthPath) {
        this.parentDeptId = parentDeptId;
        this.depth = depth;
        this.depthPath = depthPath;
    }
    
    /**
     * 경로 업데이트 (부모 이동 시 하위 조직도 함께 업데이트)
     */
    public void updatePath(String depthPath, int depth) {
        this.depthPath = depthPath;
        this.depth = depth;
    }
    
    /**
     * 순서 변경
     */
    public void updateSortOrd(int sortOrd) {
        this.sortOrd = sortOrd;
    }
}

