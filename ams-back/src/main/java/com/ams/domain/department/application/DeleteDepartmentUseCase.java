package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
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
 * 부서 삭제 유스케이스
 * 
 * Why: 부서 삭제는 하위 조직/멤버 존재 여부 검증이 필요한 중요한 비즈니스 규칙을 포함.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DeleteDepartmentUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final DepartmentCommandPort departmentCommandPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public void execute(Long departmentId) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        // Why: 하위 조직이 있으면 먼저 이동/삭제해야 함 (데이터 무결성)
        int childCount = departmentQueryPort.countByParentDeptId(departmentId);
        if (childCount > 0) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_HAS_CHILDREN);
        }

        // Why: 소속 멤버가 있으면 먼저 이동해야 함 (데이터 무결성)
        int memberCount = departmentQueryPort.countMembersByDeptId(departmentId);
        if (memberCount > 0) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_HAS_MEMBERS);
        }

        departmentCommandPort.delete(department);

        log.info("Deleted department: {} (deptId: {})", department.getDeptNm(), departmentId);
    }
}
