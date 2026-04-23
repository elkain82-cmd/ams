package com.ams.domain.department.repository;

import com.ams.domain.department.domain.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 부서 Repository
 */
@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
    
    /**
     * 회사별 전체 부서 목록 조회 (정렬: depth, sortOrd)
     */
    @Query("SELECT d FROM Department d WHERE d.companyId = :companyId ORDER BY d.depth, d.sortOrd, d.deptNm")
    List<Department> findByCompanyIdOrderByDepthAndSortOrd(@Param("companyId") Long companyId);
    
    /**
     * 회사별 루트 부서 목록 조회 (parentDeptId가 null인 부서들)
     */
    @Query("SELECT d FROM Department d WHERE d.companyId = :companyId AND d.parentDeptId IS NULL ORDER BY d.sortOrd, d.deptNm")
    List<Department> findRootDepartments(@Param("companyId") Long companyId);
    
    /**
     * 특정 부모 조직의 자식 부서 목록 조회
     */
    @Query("SELECT d FROM Department d WHERE d.companyId = :companyId AND d.parentDeptId = :parentDeptId ORDER BY d.sortOrd, d.deptNm")
    List<Department> findByParentDeptId(@Param("companyId") Long companyId, @Param("parentDeptId") Long parentDeptId);
    
    /**
     * 특정 경로로 시작하는 모든 하위 부서 조회 (자기 자신 포함)
     */
    @Query("SELECT d FROM Department d WHERE d.companyId = :companyId AND d.depthPath LIKE :pathPrefix% ORDER BY d.depth, d.sortOrd")
    List<Department> findByDepthPathStartingWith(@Param("companyId") Long companyId, @Param("pathPrefix") String pathPrefix);
    
    /**
     * 특정 경로로 시작하는 모든 하위 부서 조회 (자기 자신 제외)
     */
    @Query("SELECT d FROM Department d WHERE d.companyId = :companyId AND d.depthPath LIKE :pathPrefix% AND d.deptId != :excludeId ORDER BY d.depth, d.sortOrd")
    List<Department> findDescendants(@Param("companyId") Long companyId, @Param("pathPrefix") String pathPrefix, @Param("excludeId") Long excludeId);
    
    /**
     * 부서 코드 중복 체크
     */
    boolean existsByDeptCd(String deptCd);
    
    /**
     * 부서 코드로 조회
     */
    Optional<Department> findByDeptCd(String deptCd);
    
    /**
     * 회사별 부서 코드로 조회
     */
    Optional<Department> findByCompanyIdAndDeptCd(Long companyId, String deptCd);
    
    /**
     * 특정 부서의 멤버 수 조회 (해당 조직만)
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.deptId = :deptId")
    int countMembersByDeptId(@Param("deptId") Long deptId);
    
    /**
     * 특정 부서 및 하위 조직 전체 멤버 수 조회 (path 기반)
     */
    @Query("SELECT COUNT(u) FROM User u WHERE u.deptId IN " +
           "(SELECT d.deptId FROM Department d WHERE d.depthPath LIKE :pathPrefix%)")
    int countMembersIncludingDescendants(@Param("pathPrefix") String pathPrefix);
    
    /**
     * 특정 부모의 자식 부서 수 조회
     */
    @Query("SELECT COUNT(d) FROM Department d WHERE d.parentDeptId = :parentDeptId")
    int countByParentDeptId(@Param("parentDeptId") Long parentDeptId);
    
    /**
     * 특정 부모의 최대 sortOrd 조회
     */
    @Query("SELECT COALESCE(MAX(d.sortOrd), 0) FROM Department d WHERE d.companyId = :companyId AND d.parentDeptId = :parentDeptId")
    int findMaxSortOrdByParentDeptId(@Param("companyId") Long companyId, @Param("parentDeptId") Long parentDeptId);
    
    /**
     * 루트 부서의 최대 sortOrd 조회
     */
    @Query("SELECT COALESCE(MAX(d.sortOrd), 0) FROM Department d WHERE d.companyId = :companyId AND d.parentDeptId IS NULL")
    int findMaxSortOrdForRoot(@Param("companyId") Long companyId);
    
    /**
     * 벌크 업데이트: 하위 조직의 경로 및 깊이 갱신
     */
    @Modifying
    @Query("UPDATE Department d SET d.depthPath = CONCAT(:newPathPrefix, SUBSTRING(d.depthPath, LENGTH(:oldPathPrefix) + 1)), " +
           "d.depth = d.depth + :depthDiff " +
           "WHERE d.companyId = :companyId AND d.depthPath LIKE :oldPathPrefix% AND d.deptId != :excludeId")
    void updateDescendantsPath(
            @Param("companyId") Long companyId,
            @Param("oldPathPrefix") String oldPathPrefix,
            @Param("newPathPrefix") String newPathPrefix,
            @Param("depthDiff") int depthDiff,
            @Param("excludeId") Long excludeId
    );
}

