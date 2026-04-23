package com.ams.infrastructure.persistence.department;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.department.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

/**
 * Department 조회 어댑터
 * 
 * Why: Port 인터페이스를 구현하여 UseCase와 JPA Repository 간의 의존성을 역전시킴.
 * UseCase는 이 어댑터가 아닌 DepartmentQueryPort 인터페이스에만 의존하므로,
 * 데이터 소스 변경 시 이 어댑터만 수정하면 됨. (개방-폐쇄 원칙)
 */
@Component
@RequiredArgsConstructor
public class DepartmentQueryAdapter implements DepartmentQueryPort {

    private final DepartmentRepository departmentRepository;

    @Override
    public Optional<Department> findById(Long id) {
        return departmentRepository.findById(id);
    }

    @Override
    public List<Department> findByCompanyIdOrderByDepthAndSortOrd(Long companyId) {
        return departmentRepository.findByCompanyIdOrderByDepthAndSortOrd(companyId);
    }

    @Override
    public List<Department> findByParentDeptId(Long companyId, Long parentDeptId) {
        return departmentRepository.findByParentDeptId(companyId, parentDeptId);
    }

    @Override
    public Optional<Department> findByDeptCd(String deptCd) {
        return departmentRepository.findByDeptCd(deptCd);
    }

    @Override
    public boolean existsByDeptCd(String deptCd) {
        return departmentRepository.existsByDeptCd(deptCd);
    }

    @Override
    public int countMembersByDeptId(Long deptId) {
        return departmentRepository.countMembersByDeptId(deptId);
    }

    @Override
    public int countMembersIncludingDescendants(String depthPathPrefix) {
        return departmentRepository.countMembersIncludingDescendants(depthPathPrefix);
    }

    @Override
    public int countByParentDeptId(Long parentDeptId) {
        return departmentRepository.countByParentDeptId(parentDeptId);
    }

    @Override
    public int findMaxSortOrdByParentDeptId(Long companyId, Long parentDeptId) {
        return departmentRepository.findMaxSortOrdByParentDeptId(companyId, parentDeptId);
    }

    @Override
    public int findMaxSortOrdForRoot(Long companyId) {
        return departmentRepository.findMaxSortOrdForRoot(companyId);
    }
}
