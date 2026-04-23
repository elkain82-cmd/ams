package com.ams.domain.user.repository;

import com.ams.domain.user.domain.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

/**
 * 사용자 Repository
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByUserId(String userId);
    
    java.util.List<User> findByUserIdIn(java.util.Collection<String> userIds);

    /** 회사 + 사용자 ID 목록으로 조회 (수동휴가 초기화 후 연차 재생성 시 입사일 등 조회용) */
    java.util.List<User> findByCompanyIdAndUserIdIn(Long companyId, java.util.Collection<String> userIds);

    Optional<User> findByUserEmail(String userEmail);
    
    Optional<User> findByEmpNo(String empNo);
    
    boolean existsByUserId(String userId);
    
    boolean existsByUserEmail(String userEmail);
    
    boolean existsByEmpNo(String empNo);
    
    /**
     * 회사별 사용자 목록 조회 (검색 포함)
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND (:keyword IS NULL OR :keyword = '' OR " +
           "LOWER(u.userNm) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(u.userId) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(u.empNo) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY u.userNm ASC")
    Page<User> findByCompanyIdAndKeyword(
        @Param("companyId") Long companyId,
        @Param("keyword") String keyword,
        Pageable pageable
    );
    
    /**
     * 회사별 사용자 목록 조회 (검색 없음)
     */
    Page<User> findByCompanyIdOrderByUserNmAsc(Long companyId, Pageable pageable);
    
    /**
     * 부서별 사용자 목록 조회
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId AND u.deptId = :deptId ORDER BY u.userNm ASC")
    java.util.List<User> findByCompanyIdAndDeptId(
        @Param("companyId") Long companyId,
        @Param("deptId") Long deptId
    );
    
    /**
     * 부서별 사용자 목록 조회 (검색 포함)
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND (:deptId IS NULL OR u.deptId = :deptId) " +
           "AND (:keyword IS NULL OR :keyword = '' OR " +
           "LOWER(u.userNm) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(u.userId) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY u.userNm ASC")
    java.util.List<User> findByCompanyIdAndDeptIdAndKeyword(
        @Param("companyId") Long companyId,
        @Param("deptId") Long deptId,
        @Param("keyword") String keyword
    );

    /**
     * 회사 + 부서 목록(해당 부서 및 하위 조직 ID)에 속한 사용자 조회.
     * 휴가현황 등에서 "선택 부서 + 하위 조직 임직원" 필터용.
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId AND u.deptId IN :deptIds ORDER BY u.userNm ASC")
    java.util.List<User> findByCompanyIdAndDeptIdIn(
        @Param("companyId") Long companyId,
        @Param("deptIds") java.util.List<Long> deptIds
    );

    /**
     * 회사 + 부서 목록(해당 부서 및 하위 조직 ID)에 속한 사용자 조회 (페이징, 검색 없음).
     * 임직원관리 목록에서 부서 필터 시 하위조직 포함용.
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId AND u.deptId IN :deptIds ORDER BY u.userNm ASC")
    Page<User> findByCompanyIdAndDeptIdInWithPageable(
        @Param("companyId") Long companyId,
        @Param("deptIds") java.util.List<Long> deptIds,
        Pageable pageable
    );

    /**
     * 회사 + 부서 목록에 속한 사용자 조회 (페이징, 검색 포함).
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId AND u.deptId IN :deptIds " +
           "AND (LOWER(u.userNm) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(u.userId) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(u.empNo) LIKE LOWER(CONCAT('%', :keyword, '%'))) ORDER BY u.userNm ASC")
    Page<User> findByCompanyIdAndDeptIdInAndKeyword(
        @Param("companyId") Long companyId,
        @Param("deptIds") java.util.List<Long> deptIds,
        @Param("keyword") String keyword,
        Pageable pageable
    );
    
    /**
     * 직위별 사용자 수 조회
     */
    int countByPositionId(Long positionId);
    
    /**
     * 직무별 사용자 수 조회
     */
    int countByDutyId(Long dutyId);
    
    /**
     * 근로형태별 사용자 수 조회
     */
    int countByWorkTypeId(Long workTypeId);

    /**
     * 회사 + 입사년도 기준 마지막 사번 조회.
     * 형식: YYYYAXXX (예: 2026A001)
     */
    @Query(
        value = "SELECT EMP_NO FROM TBL_USER " +
                "WHERE COMPANY_ID = :companyId " +
                "AND EMP_NO LIKE CONCAT(:joinYear, 'A%') " +
                "AND LENGTH(EMP_NO) = 8 " +
                "ORDER BY EMP_NO DESC LIMIT 1",
        nativeQuery = true
    )
    String findLatestEmpNoByCompanyIdAndJoinYear(
        @Param("companyId") Long companyId,
        @Param("joinYear") String joinYear
    );
    
    /**
     * 회사별 전체 사용자 목록 조회 (배치용)
     */
    java.util.List<User> findByCompanyId(Long companyId);
    
    /**
     * 회사 + 입사일 범위로 사용자 조회 (수동휴가생성 대상자 검색용).
     * 재직자만: resignDate IS NULL OR resignDate >= joinDateEnd
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND u.joinDate >= :joinDateStart AND u.joinDate <= :joinDateEnd " +
           "AND (u.resignDate IS NULL OR u.resignDate >= :joinDateEnd) " +
           "ORDER BY u.joinDate ASC, u.userNm ASC")
    java.util.List<User> findByCompanyIdAndJoinDateBetween(
        @Param("companyId") Long companyId,
        @Param("joinDateStart") LocalDate joinDateStart,
        @Param("joinDateEnd") LocalDate joinDateEnd
    );

    /**
     * 입사일의 월/일이 특정 값인 사용자 조회 (입사일 기준 연차 생성용)
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND EXTRACT(MONTH FROM u.joinDate) = :month " +
           "AND EXTRACT(DAY FROM u.joinDate) = :day")
    java.util.List<User> findByCompanyIdAndJoinDateMonthAndDay(
        @Param("companyId") Long companyId,
        @Param("month") int month,
        @Param("day") int day
    );
    
    /**
     * 월차 생성 대상자 조회 (매월 1일용): 해당 월 1일 기준 이미 입사했고, 1년 미만인 재직자.
     * - join_date <= today: 그 날짜 기준 이미 입사한 사람만 (미래 입사자 제외)
     * - join_date > cutoff (today - 1년): 1주년 미만
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND u.joinDate > :cutoff " +
           "AND u.joinDate <= :today " +
           "AND (u.resignDate IS NULL OR u.resignDate >= :today)")
    java.util.List<User> findEligibleForMonthlyLeave(
        @Param("companyId") Long companyId,
        @Param("cutoff") java.time.LocalDate cutoff,
        @Param("today") java.time.LocalDate today
    );

    /**
     * 1주년 전환 대상자: join_date + 1년 = businessDate 이고 재직자
     * (joinDate = businessDate - 1년, resign_date null 또는 >= businessDate)
     */
    @Query("SELECT u FROM User u WHERE u.companyId = :companyId " +
           "AND u.joinDate = :joinDateOneYearAgo " +
           "AND (u.resignDate IS NULL OR u.resignDate >= :businessDate)")
    java.util.List<User> findFirstAnniversaryTargets(
        @Param("companyId") Long companyId,
        @Param("joinDateOneYearAgo") java.time.LocalDate joinDateOneYearAgo,
        @Param("businessDate") java.time.LocalDate businessDate
    );
}

