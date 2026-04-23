package com.ams.infrastructure.persistence.user;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.domain.user.repository.UserRepository;
import com.ams.global.common.paging.PageQuery;
import com.ams.global.common.paging.PagedResult;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

/**
 * User 조회 어댑터
 * 
 * Why: Port 인터페이스를 구현하여 UseCase와 JPA Repository 간의 의존성을 역전시킴.
 * UseCase는 이 어댑터가 아닌 UserQueryPort 인터페이스에만 의존하므로,
 * 데이터 소스 변경 시 이 어댑터만 수정하면 됨. (개방-폐쇄 원칙)
 * 
 * PR5: PageQuery↔Pageable, Page↔PagedResult 변환 책임을 담당
 */
@Component
@RequiredArgsConstructor
public class UserQueryAdapter implements UserQueryPort {

    private final UserRepository userRepository;

    @Override
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public Optional<User> findByUserId(String userId) {
        return userRepository.findByUserId(userId);
    }

    @Override
    public List<User> findByUserIdIn(Iterable<String> userIds) {
        java.util.Collection<String> list = new java.util.ArrayList<>();
        userIds.forEach(list::add);
        return userRepository.findByUserIdIn(list);
    }

    @Override
    public List<User> findAllById(Iterable<Long> ids) {
        return userRepository.findAllById(ids);
    }

    @Override
    public PagedResult<User> findByCompanyIdAndKeyword(Long companyId, String keyword, PageQuery pageQuery) {
        Pageable pageable = toPageable(pageQuery);
        Page<User> page = userRepository.findByCompanyIdAndKeyword(companyId, keyword, pageable);
        return toPagedResult(page);
    }

    @Override
    public PagedResult<User> findByCompanyIdOrderByUserNmAsc(Long companyId, PageQuery pageQuery) {
        Pageable pageable = toPageable(pageQuery);
        Page<User> page = userRepository.findByCompanyIdOrderByUserNmAsc(companyId, pageable);
        return toPagedResult(page);
    }

    @Override
    public List<User> findByCompanyIdAndDeptId(Long companyId, Long deptId) {
        return userRepository.findByCompanyIdAndDeptId(companyId, deptId);
    }

    @Override
    public List<User> findByCompanyIdAndDeptIdAndKeyword(Long companyId, Long deptId, String keyword) {
        return userRepository.findByCompanyIdAndDeptIdAndKeyword(companyId, deptId, keyword);
    }

    @Override
    public PagedResult<User> findByCompanyIdAndDeptIdIn(Long companyId, List<Long> deptIds, PageQuery pageQuery) {
        Pageable pageable = toPageable(pageQuery);
        Page<User> page = userRepository.findByCompanyIdAndDeptIdInWithPageable(companyId, deptIds, pageable);
        return toPagedResult(page);
    }

    @Override
    public PagedResult<User> findByCompanyIdAndDeptIdInAndKeyword(Long companyId, List<Long> deptIds, String keyword, PageQuery pageQuery) {
        Pageable pageable = toPageable(pageQuery);
        Page<User> page = userRepository.findByCompanyIdAndDeptIdInAndKeyword(companyId, deptIds, keyword, pageable);
        return toPagedResult(page);
    }

    @Override
    public boolean existsByUserId(String userId) {
        return userRepository.existsByUserId(userId);
    }

    @Override
    public boolean existsByUserEmail(String userEmail) {
        return userRepository.existsByUserEmail(userEmail);
    }

    @Override
    public boolean existsByEmpNo(String empNo) {
        return userRepository.existsByEmpNo(empNo);
    }

    @Override
    public String findLatestEmpNoByCompanyIdAndJoinYear(Long companyId, String joinYear) {
        return userRepository.findLatestEmpNoByCompanyIdAndJoinYear(companyId, joinYear);
    }

    /**
     * Convert domain PageQuery to Spring Data Pageable.
     * 
     * Why: Repository는 Pageable을 요구하므로 Adapter에서 변환 책임을 담당
     */
    private Pageable toPageable(PageQuery pageQuery) {
        return PageRequest.of(pageQuery.getPage(), pageQuery.getSize());
    }

    /**
     * Convert Spring Data Page to domain PagedResult.
     * 
     * Why: UseCase/Port는 Spring Data 타입을 사용하지 않으므로 Adapter에서 변환 책임을 담당
     */
    private <T> PagedResult<T> toPagedResult(Page<T> page) {
        return PagedResult.of(
                page.getContent(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages()
        );
    }
}
