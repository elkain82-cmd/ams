package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 조직 트리 조회 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 조직 트리 조회 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindOrganizationTreeUseCase {

    private final DepartmentQueryPort departmentQueryPort;
    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    /**
     * 조직 트리 조회
     * 
     * @return 트리 구조의 부서 목록 (루트 노드들)
     */
    @Transactional(readOnly = true)
    public List<DepartmentResponse> execute() {
        Long companyId = tenantProvider.getCompanyId();

        List<Department> allDepartments = departmentQueryPort.findByCompanyIdOrderByDepthAndSortOrd(companyId);

        if (allDepartments.isEmpty()) {
            return Collections.emptyList();
        }

        // Why: N+1 쿼리 방지를 위해 조직장/멤버 수를 미리 일괄 조회
        Map<Long, Integer> memberCountMap = new HashMap<>();
        Map<String, String> managerNameMap = new HashMap<>();

        Set<String> managerIds = allDepartments.stream()
                .map(Department::getManagerId)
                .filter(Objects::nonNull)
                .collect(Collectors.toSet());

        if (!managerIds.isEmpty()) {
            userQueryPort.findByUserIdIn(managerIds).forEach(user ->
                    managerNameMap.put(user.getUserId(), user.getUserNm())
            );
        }

        for (Department dept : allDepartments) {
            int memberCount = departmentQueryPort.countMembersIncludingDescendants(dept.getDepthPath());
            memberCountMap.put(dept.getDeptId(), memberCount);
        }

        // DTO 변환 및 Map으로 저장
        Map<Long, DepartmentResponse> deptMap = new LinkedHashMap<>();
        for (Department dept : allDepartments) {
            String managerName = dept.getManagerId() != null ? managerNameMap.get(dept.getManagerId()) : null;
            int memberCount = memberCountMap.getOrDefault(dept.getDeptId(), 0);
            deptMap.put(dept.getDeptId(), DepartmentResponse.from(dept, managerName, memberCount));
        }

        // 트리 구조 구성
        List<DepartmentResponse> rootDepartments = new ArrayList<>();
        for (DepartmentResponse dept : deptMap.values()) {
            if (dept.getParentDeptId() == null) {
                rootDepartments.add(dept);
            } else {
                DepartmentResponse parent = deptMap.get(dept.getParentDeptId());
                if (parent != null) {
                    parent.addChild(dept);
                }
            }
        }

        log.info("Retrieved organization tree for company {}: {} total departments, {} root departments",
                companyId, allDepartments.size(), rootDepartments.size());

        return rootDepartments;
    }
}
