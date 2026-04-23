package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.dto.MoveDepartmentRequest;
import com.ams.domain.department.port.DepartmentCommandPort;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 부서 이동 유스케이스
 * 
 * Why: 부서 이동은 복잡한 비즈니스 규칙(순환 방지, 하위 path 벌크 업데이트)을 포함하므로
 * 독립된 유스케이스로 분리하여 단일 책임을 유지한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class MoveDepartmentUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final DepartmentCommandPort departmentCommandPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public DepartmentResponse execute(Long departmentId, MoveDepartmentRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        // Why: 자기 자신을 부모로 설정하는 것은 논리적으로 불가능
        if (request.getNewParentDeptId().equals(departmentId)) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_INVALID_MOVE, "자기 자신으로 이동할 수 없습니다.");
        }

        Department newParent = departmentQueryPort.findById(request.getNewParentDeptId())
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!newParent.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        // Why: 순환 구조 방지 - 자신의 하위 조직으로 이동 불가
        if (newParent.getDepthPath() != null && department.getDepthPath() != null && 
            newParent.getDepthPath().startsWith(department.getDepthPath())) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_INVALID_MOVE, "하위 조직으로 이동할 수 없습니다.");
        }

        String oldDepthPath = department.getDepthPath();
        int oldDepth = department.getDepth();

        int newDepth = newParent.getDepth() + 1;
        String newDepthPath = newParent.getDepthPath() + department.getDeptId() + "/";
        int depthDiff = newDepth - oldDepth;

        int sortOrd = request.getSortOrd() != null ? request.getSortOrd()
                : departmentQueryPort.findMaxSortOrdByParentDeptId(companyId, request.getNewParentDeptId()) + 1;

        department.move(request.getNewParentDeptId(), newDepth, newDepthPath);
        department.updateSortOrd(sortOrd);

        // Why: 하위 조직들의 depthPath/depth도 함께 업데이트해야 트리 구조 일관성 유지
        departmentCommandPort.updateDescendantsPath(companyId, oldDepthPath, newDepthPath, depthDiff, departmentId);

        log.info("Moved department: {} (deptId: {}) to parent: {} (deptId: {})",
                department.getDeptNm(), departmentId, newParent.getDeptNm(), request.getNewParentDeptId());

        return DepartmentResponse.from(department);
    }
}
