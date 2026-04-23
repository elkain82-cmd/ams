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
 * 조직장 선임 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class SetDepartmentManagerUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public DepartmentResponse execute(Long departmentId, String userId) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        User user = userQueryPort.findByUserId(userId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));

        if (!user.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        department.update(department.getDeptNm(), department.getDeptCd(), user.getUserId(), department.getSortOrd());

        log.info("Set manager {} for department {}", userId, departmentId);

        int memberCount = departmentQueryPort.countMembersIncludingDescendants(department.getDepthPath());
        return DepartmentResponse.from(department, user.getUserNm(), memberCount);
    }
}
