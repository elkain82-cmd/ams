package com.ams.domain.department.dto;

import com.ams.domain.department.domain.Department;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 부서 응답 DTO
 */
@Getter
@Builder
public class DepartmentResponse {
    
    private Long deptId;
    private Long companyId;
    private Long parentDeptId;
    private String managerId;
    private String managerName;
    private String deptNm;
    private String deptCd;
    private Integer sortOrd;
    private Integer depth;
    private String depthPath;
    private Integer memberCount;
    private LocalDateTime saveDate;
    private LocalDateTime updateDate;
    
    @Builder.Default
    private List<DepartmentResponse> children = new ArrayList<>();
    
    /**
     * Entity를 DTO로 변환 (기본)
     */
    public static DepartmentResponse from(Department department) {
        return DepartmentResponse.builder()
                .deptId(department.getDeptId())
                .companyId(department.getCompanyId())
                .parentDeptId(department.getParentDeptId())
                .managerId(department.getManagerId())
                .deptNm(department.getDeptNm())
                .deptCd(department.getDeptCd())
                .sortOrd(department.getSortOrd())
                .depth(department.getDepth())
                .depthPath(department.getDepthPath())
                .memberCount(0)
                .saveDate(department.getSaveDate())
                .updateDate(department.getUpdateDate())
                .children(new ArrayList<>())
                .build();
    }
    
    /**
     * Entity를 DTO로 변환 (조직장 이름, 멤버 수 포함)
     */
    public static DepartmentResponse from(Department department, String managerName, int memberCount) {
        return DepartmentResponse.builder()
                .deptId(department.getDeptId())
                .companyId(department.getCompanyId())
                .parentDeptId(department.getParentDeptId())
                .managerId(department.getManagerId())
                .managerName(managerName)
                .deptNm(department.getDeptNm())
                .deptCd(department.getDeptCd())
                .sortOrd(department.getSortOrd())
                .depth(department.getDepth())
                .depthPath(department.getDepthPath())
                .memberCount(memberCount)
                .saveDate(department.getSaveDate())
                .updateDate(department.getUpdateDate())
                .children(new ArrayList<>())
                .build();
    }
    
    /**
     * 자식 노드 추가
     */
    public void addChild(DepartmentResponse child) {
        this.children.add(child);
    }
}

