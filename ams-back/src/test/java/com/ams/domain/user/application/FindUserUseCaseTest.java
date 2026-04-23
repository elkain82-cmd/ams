package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

/**
 * FindUserUseCase 단위 테스트
 * - 사용자 상세 조회 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class FindUserUseCaseTest {

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private DepartmentQueryPort departmentQueryPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private FindUserUseCase findUserUseCase;

    private static final Long COMPANY_ID = 1L;
    private static final String USER_ID = "100";

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 사용자 ID로 상세 정보 조회")
    void execute_WithValidUserId_ShouldReturnUserResponse() {
        // Given
        User user = User.builder()
                .userId("testuser")
                .companyId(COMPANY_ID)
                .userNm("테스트 사용자")
                .userEmail("test@example.com")
                .userStatusCd("ACTIVE")
                .build();

        when(userQueryPort.findByUserId("testuser")).thenReturn(Optional.of(user));

        // When
        UserResponse result = findUserUseCase.execute("testuser");

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getUserId()).isEqualTo("testuser");
        assertThat(result.getUserNm()).isEqualTo("테스트 사용자");

        verify(userQueryPort, times(1)).findByUserId("testuser");
    }

    @Test
    @DisplayName("예외: 존재하지 않는 사용자 ID로 조회 시 USER_NOT_FOUND")
    void execute_WithNonExistentUserId_ShouldThrowUserNotFound() {
        // Given
        String nonExistentUserId = "999";
        when(userQueryPort.findByUserId(nonExistentUserId)).thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> findUserUseCase.execute(nonExistentUserId))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.USER_NOT_FOUND);
                });

        verify(userQueryPort, times(1)).findByUserId(nonExistentUserId);
    }
}
