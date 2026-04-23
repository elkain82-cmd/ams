package com.ams.domain.user.application;

import com.ams.domain.department.repository.DepartmentRepository;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.common.paging.PageQuery;
import com.ams.global.common.paging.PagedResult;
import com.ams.global.common.response.PageResponse;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * 사용자 목록 조회 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 사용자 목록 조회(검색/페이징) 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 * 
 * PR5: Page/Pageable(Spring Data 타입)을 PagedResult/PageQuery(도메인 타입)으로 전환 완료
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindUsersUseCase {

    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;
    private final DepartmentRepository departmentRepository;

    /**
     * 사용자 목록 조회 (페이징, 검색, 부서 필터 지원).
     * deptIds가 비어있지 않으면 해당 부서+하위 조직 소속만 조회.
     *
     * @param keyword 검색어 (이름, ID, 사번)
     * @param pageQuery 페이징 정보 (도메인 타입)
     * @param deptIds 부서 필터 (해당 부서 및 하위 조직 ID 목록, null 또는 비면 전사)
     * @return 페이징된 사용자 목록 응답
     */
    @Transactional(readOnly = true)
    public PageResponse<UserResponse> execute(String keyword, PageQuery pageQuery, java.util.List<Long> deptIds) {
        Long companyId = tenantProvider.getCompanyId();

        PagedResult<User> userPage;

        if (deptIds != null && !deptIds.isEmpty()) {
            if (StringUtils.hasText(keyword)) {
                userPage = userQueryPort.findByCompanyIdAndDeptIdInAndKeyword(companyId, deptIds, keyword.trim(), pageQuery);
            } else {
                userPage = userQueryPort.findByCompanyIdAndDeptIdIn(companyId, deptIds, pageQuery);
            }
        } else {
            if (StringUtils.hasText(keyword)) {
                userPage = userQueryPort.findByCompanyIdAndKeyword(companyId, keyword.trim(), pageQuery);
            } else {
                userPage = userQueryPort.findByCompanyIdOrderByUserNmAsc(companyId, pageQuery);
            }
        }

        List<User> users = userPage.getContent();
        Set<Long> userDeptIds = users.stream()
                .map(User::getDeptId)
                .filter(java.util.Objects::nonNull)
                .collect(Collectors.toSet());
        Map<Long, String> deptIdToName = userDeptIds.isEmpty() ? Map.of()
                : departmentRepository.findAllById(userDeptIds).stream()
                        .collect(Collectors.toMap(d -> d.getDeptId(), d -> d.getDeptNm()));

        List<UserResponse> content = users.stream()
                .map(u -> UserResponse.from(u, false, u.getDeptId() != null ? deptIdToName.get(u.getDeptId()) : null))
                .toList();

        log.info("Retrieved {} employees for company {} (page: {}, size: {}, deptFilter: {})",
                userPage.getTotalElements(), companyId, pageQuery.getPage(), pageQuery.getSize(),
                deptIds != null && !deptIds.isEmpty());

        return PageResponse.of(
                content,
                userPage.getPageNumber(),
                userPage.getPageSize(),
                userPage.getTotalElements(),
                userPage.getTotalPages()
        );
    }
}
