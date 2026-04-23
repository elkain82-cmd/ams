package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 조직장 해제 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class RemoveDepartmentManagerUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public DepartmentResponse execute(Long departmentId) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        department.update(department.getDeptNm(), department.getDeptCd(), null, department.getSortOrd());

        log.info("Removed manager for department {}", departmentId);

        int memberCount = departmentQueryPort.countMembersIncludingDescendants(department.getDepthPath());
        return DepartmentResponse.from(department, null, memberCount);
    }
}
