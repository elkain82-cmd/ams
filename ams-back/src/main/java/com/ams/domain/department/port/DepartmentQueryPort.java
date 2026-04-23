package com.ams.domain.department.port;

import com.ams.domain.department.domain.Department;

import java.util.List;
import java.util.Optional;

/**
 * Department 조회 포트 인터페이스
 * 
 * Why: UseCase가 JPA Repository에 직접 의존하지 않도록 추상화 계층을 제공.
 * application/domain 레이어는 이 인터페이스에만 의존하고,
 * 실제 JPA 구현은 infrastructure 레이어의 Adapter가 담당한다. (의존성 역전 원칙)
 */
public interface DepartmentQueryPort {
    
    /**
     * ID로 부서 조회
     */
    Optional<Department> findById(Long id);
    
    /**
     * 회사별 전체 부서 목록 조회 (정렬: depth, sortOrd)
     */
    List<Department> findByCompanyIdOrderByDepthAndSortOrd(Long companyId);
    
    /**
     * 특정 부모의 자식 부서 목록 조회
     */
    List<Department> findByParentDeptId(Long companyId, Long parentDeptId);
    
    /**
     * 부서 코드로 조회
     */
    Optional<Department> findByDeptCd(String deptCd);
    
    /**
     * 부서 코드 중복 체크
     */
    boolean existsByDeptCd(String deptCd);
    
    /**
     * 특정 부서의 멤버 수 조회 (해당 조직만)
     */
    int countMembersByDeptId(Long deptId);
    
    /**
     * 특정 부서 및 하위 조직 전체 멤버 수 조회 (path 기반)
     */
    int countMembersIncludingDescendants(String depthPathPrefix);
    
    /**
     * 특정 부모의 자식 부서 수 조회
     */
    int countByParentDeptId(Long parentDeptId);
    
    /**
     * 특정 부모의 최대 sortOrd 조회
     */
    int findMaxSortOrdByParentDeptId(Long companyId, Long parentDeptId);
    
    /**
     * 루트 부서의 최대 sortOrd 조회
     */
    int findMaxSortOrdForRoot(Long companyId);
}
