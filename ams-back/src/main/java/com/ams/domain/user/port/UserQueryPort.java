package com.ams.domain.user.port;

import com.ams.domain.user.domain.User;
import com.ams.global.common.paging.PageQuery;
import com.ams.global.common.paging.PagedResult;

import java.util.List;
import java.util.Optional;

/**
 * User 조회 포트 인터페이스
 * 
 * Why: UseCase가 JPA Repository에 직접 의존하지 않도록 추상화 계층을 제공.
 * application/domain 레이어는 이 인터페이스에만 의존하고,
 * 실제 JPA 구현은 infrastructure 레이어의 Adapter가 담당한다. (의존성 역전 원칙)
 * 
 * PR5: Page/Pageable(Spring Data 타입)을 PagedResult/PageQuery(도메인 타입)으로 전환 완료
 */
public interface UserQueryPort {
    
    /**
     * PK(ID)로 사용자 조회
     */
    Optional<User> findById(Long id);
    
    /**
     * 로그인 ID(USER_ID)로 사용자 조회
     */
    Optional<User> findByUserId(String userId);
    
    /**
     * 여러 로그인 ID로 사용자 일괄 조회
     */
    List<User> findByUserIdIn(Iterable<String> userIds);
    
    /**
     * 여러 ID로 사용자 일괄 조회
     */
    List<User> findAllById(Iterable<Long> ids);
    
    /**
     * 회사별 사용자 목록 조회 (검색 포함, 페이징)
     */
    PagedResult<User> findByCompanyIdAndKeyword(Long companyId, String keyword, PageQuery pageQuery);
    
    /**
     * 회사별 사용자 목록 조회 (검색 없음, 페이징)
     */
    PagedResult<User> findByCompanyIdOrderByUserNmAsc(Long companyId, PageQuery pageQuery);
    
    /**
     * 부서별 사용자 목록 조회
     */
    List<User> findByCompanyIdAndDeptId(Long companyId, Long deptId);
    
    /**
     * 부서별 사용자 목록 조회 (검색 포함)
     */
    List<User> findByCompanyIdAndDeptIdAndKeyword(Long companyId, Long deptId, String keyword);

    /**
     * 회사 + 부서 ID 목록(해당 부서 및 하위)에 속한 사용자 조회 (페이징).
     */
    PagedResult<User> findByCompanyIdAndDeptIdIn(Long companyId, List<Long> deptIds, PageQuery pageQuery);

    /**
     * 회사 + 부서 ID 목록에 속한 사용자 조회 (페이징, 검색 포함).
     */
    PagedResult<User> findByCompanyIdAndDeptIdInAndKeyword(Long companyId, List<Long> deptIds, String keyword, PageQuery pageQuery);
    
    /**
     * 로그인 ID(USER_ID) 중복 검사
     */
    boolean existsByUserId(String userId);
    
    /**
     * 이메일 중복 검사
     */
    boolean existsByUserEmail(String userEmail);
    
    /**
     * 사번 중복 검사
     */
    boolean existsByEmpNo(String empNo);

    /**
     * 회사 + 입사년도 기준 마지막 사번 조회.
     */
    String findLatestEmpNoByCompanyIdAndJoinYear(Long companyId, String joinYear);
}
