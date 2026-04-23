package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.ReorderDepartmentRequest;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 부서 순서 변경 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ReorderDepartmentsUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public void execute(Long parentId, ReorderDepartmentRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        List<Long> departmentIds = request.getDepartmentIds();

        for (int i = 0; i < departmentIds.size(); i++) {
            Department department = departmentQueryPort.findById(departmentIds.get(i))
                    .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

            if (!department.getCompanyId().equals(companyId)) {
                throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
            }

            // Why: 같은 부모의 자식들만 순서 변경 가능 (UI/UX 일관성)
            if ((parentId == null && department.getParentDeptId() != null) ||
                    (parentId != null && !parentId.equals(department.getParentDeptId()))) {
                throw new BusinessException(BaseResponseCode.BAD_REQUEST, "같은 부모 조직의 하위 조직만 순서 변경이 가능합니다.");
            }

            department.updateSortOrd(i);
        }

        log.info("Reordered {} departments under parent: {}", departmentIds.size(), parentId);
    }
}
