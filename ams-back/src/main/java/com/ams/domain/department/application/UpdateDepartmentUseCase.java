package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.dto.UpdateDepartmentRequest;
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

import java.util.Optional;

/**
 * 부서 수정 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class UpdateDepartmentUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public DepartmentResponse execute(Long departmentId, UpdateDepartmentRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        Department department = departmentQueryPort.findById(departmentId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

        if (!department.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        // Why: 코드 중복 체크 시 자기 자신은 제외
        Optional<Department> existingDept = departmentQueryPort.findByDeptCd(request.getDeptCd());
        if (existingDept.isPresent() && !existingDept.get().getDeptId().equals(departmentId)) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_CODE_DUPLICATE);
        }

        if (request.getManagerId() != null) {
            userQueryPort.findByUserId(request.getManagerId())
                    .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));
        }

        Integer sortOrd = request.getSortOrd() != null ? request.getSortOrd() : department.getSortOrd();
        department.update(request.getDeptNm(), request.getDeptCd(), request.getManagerId(), sortOrd);

        log.info("Updated department: {} (deptId: {})", department.getDeptNm(), departmentId);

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
