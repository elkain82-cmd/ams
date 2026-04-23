package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 부서 상세 조회 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindDepartmentUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional(readOnly = true)
    public DepartmentResponse execute(Long departmentId) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        String managerName = null;
        if (department.getManagerId() != null) {
            managerName = userQueryPort.findByUserId(department.getManagerId())
                    .map(User::getUserNm)
                    .orElse(null);
        }

        int memberCount = departmentQueryPort.countMembersByDeptId(departmentId);

        return DepartmentResponse.from(department, managerName, memberCount);
    }
}
