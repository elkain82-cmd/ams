package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 하위 부서 목록 조회 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindChildDepartmentsUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional(readOnly = true)
    public List<DepartmentResponse> execute(Long parentId) {
        Long companyId = tenantProvider.getCompanyId();

        List<Department> children = departmentQueryPort.findByParentDeptId(companyId, parentId);

        return children.stream()
                .map(dept -> {
                    String managerName = null;
                    if (dept.getManagerId() != null) {
                        managerName = userQueryPort.findByUserId(dept.getManagerId())
                                .map(User::getUserNm)
                                .orElse(null);
                    }
                    int memberCount = departmentQueryPort.countMembersByDeptId(dept.getDeptId());
                    return DepartmentResponse.from(dept, managerName, memberCount);
                })
                .collect(Collectors.toList());
    }
}
