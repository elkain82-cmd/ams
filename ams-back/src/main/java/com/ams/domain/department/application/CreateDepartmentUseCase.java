package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.CreateDepartmentRequest;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentCommandPort;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 부서 생성 유스케이스
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CreateDepartmentUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final DepartmentCommandPort departmentCommandPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional
    public DepartmentResponse execute(CreateDepartmentRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        // Why: 부서 코드는 전체 시스템에서 고유해야 함
        if (departmentQueryPort.existsByDeptCd(request.getDeptCd())) {
            throw new BusinessException(BaseResponseCode.DEPARTMENT_CODE_DUPLICATE);
        }

        int depth = 0;
        String depthPath;
        int sortOrd;

        if (request.getParentDeptId() != null) {
            Department parent = departmentQueryPort.findById(request.getParentDeptId())
                    .orElseThrow(() -> new BusinessException(BaseResponseCode.DEPARTMENT_NOT_FOUND));

            if (!parent.getCompanyId().equals(companyId)) {
                throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
            }

            depth = parent.getDepth() + 1;
            sortOrd = request.getSortOrd() != null ? request.getSortOrd()
                    : departmentQueryPort.findMaxSortOrdByParentDeptId(companyId, request.getParentDeptId()) + 1;
        } else {
            sortOrd = request.getSortOrd() != null ? request.getSortOrd()
                    : departmentQueryPort.findMaxSortOrdForRoot(companyId) + 1;
        }

        if (request.getManagerId() != null) {
            userQueryPort.findByUserId(request.getManagerId())
                    .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));
        }

        Department department = Department.builder()
                .companyId(companyId)
                .parentDeptId(request.getParentDeptId())
                .managerId(request.getManagerId())
                .deptNm(request.getDeptNm())
                .deptCd(request.getDeptCd())
                .sortOrd(sortOrd)
                .depth(depth)
                .build();

        department = departmentCommandPort.save(department);

        // Why: depthPath는 ID가 생성된 후에만 설정 가능
        if (request.getParentDeptId() != null) {
            Department parent = departmentQueryPort.findById(request.getParentDeptId()).get();
            depthPath = parent.getDepthPath() + department.getDeptId() + "/";
        } else {
            depthPath = "/" + department.getDeptId() + "/";
        }
        department.updatePath(depthPath, depth);
        department = departmentCommandPort.save(department);

        log.info("Created department: {} (deptId: {}) under parent: {}",
                department.getDeptNm(), department.getDeptId(), request.getParentDeptId());

        return DepartmentResponse.from(department);
    }
}
