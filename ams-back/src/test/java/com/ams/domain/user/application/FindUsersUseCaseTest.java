package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.common.paging.PageQuery;
import com.ams.global.common.paging.PagedResult;
import com.ams.global.common.response.PageResponse;
import com.ams.global.security.tenant.TenantProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

/**
 * FindUsersUseCase 단위 테스트
 * - 사용자 목록 조회 유스케이스 검증
 * - PR5: PageQuery/PagedResult 도메인 페이징 타입 사용 검증
 */
@ExtendWith(MockitoExtension.class)
class FindUsersUseCaseTest {

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private FindUsersUseCase findUsersUseCase;

    private static final Long COMPANY_ID = 1L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 검색어 없이 전체 사용자 목록 조회")
    void execute_WithoutKeyword_ShouldReturnAllUsers() {
        // Given
        PageQuery pageQuery = PageQuery.of(0, 10);

        User user1 = User.builder()
                .userId("1")
                .companyId(COMPANY_ID)
                .userNm("사용자1")
                .userStatusCd("ACTIVE")
                .build();

        User user2 = User.builder()
                .userId("2")
                .companyId(COMPANY_ID)
                .userNm("사용자2")
                .userStatusCd("ACTIVE")
                .build();

        List<User> users = Arrays.asList(user1, user2);
        PagedResult<User> pagedResult = PagedResult.of(users, 0, 10, 2L, 1);

        when(userQueryPort.findByCompanyIdOrderByUserNmAsc(COMPANY_ID, pageQuery))
                .thenReturn(pagedResult);

        // When
        PageResponse<UserResponse> result = findUsersUseCase.execute(null, pageQuery, List.of());

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getContent()).hasSize(2);
        assertThat(result.getTotalElements()).isEqualTo(2L);
        assertThat(result.getTotalPages()).isEqualTo(1);
        assertThat(result.getPage()).isEqualTo(0);
        assertThat(result.getSize()).isEqualTo(10);

        verify(userQueryPort, times(1)).findByCompanyIdOrderByUserNmAsc(COMPANY_ID, pageQuery);
        verify(userQueryPort, never()).findByCompanyIdAndKeyword(anyLong(), anyString(), any());
    }

    @Test
    @DisplayName("성공: 검색어로 사용자 목록 조회")
    void execute_WithKeyword_ShouldReturnFilteredUsers() {
        // Given
        PageQuery pageQuery = PageQuery.of(0, 10);
        String keyword = "홍길동";

        User user = User.builder()
                .userId("1")
                .companyId(COMPANY_ID)
                .userNm("홍길동")
                .userStatusCd("ACTIVE")
                .build();

        List<User> users = List.of(user);
        PagedResult<User> pagedResult = PagedResult.of(users, 0, 10, 1L, 1);

        when(userQueryPort.findByCompanyIdAndKeyword(COMPANY_ID, keyword, pageQuery))
                .thenReturn(pagedResult);

        // When
        PageResponse<UserResponse> result = findUsersUseCase.execute(keyword, pageQuery, List.of());

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getUserNm()).isEqualTo("홍길동");
        assertThat(result.getTotalElements()).isEqualTo(1L);

        verify(userQueryPort, times(1)).findByCompanyIdAndKeyword(COMPANY_ID, keyword, pageQuery);
        verify(userQueryPort, never()).findByCompanyIdOrderByUserNmAsc(anyLong(), any());
    }

    @Test
    @DisplayName("성공: 빈 검색어는 전체 조회로 처리")
    void execute_WithEmptyKeyword_ShouldReturnAllUsers() {
        // Given
        PageQuery pageQuery = PageQuery.of(0, 10);
        PagedResult<User> pagedResult = PagedResult.of(List.of(), 0, 10, 0L, 0);

        when(userQueryPort.findByCompanyIdOrderByUserNmAsc(COMPANY_ID, pageQuery))
                .thenReturn(pagedResult);

        // When
        PageResponse<UserResponse> result = findUsersUseCase.execute("", pageQuery, List.of());

        // Then
        assertThat(result.getContent()).isEmpty();
        verify(userQueryPort, times(1)).findByCompanyIdOrderByUserNmAsc(COMPANY_ID, pageQuery);
    }
}
