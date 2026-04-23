package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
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
 * ChangeUserDepartmentUseCase 단위 테스트
 * - 사용자 부서 변경 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class ChangeUserDepartmentUseCaseTest {

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private ChangeUserDepartmentUseCase changeUserDepartmentUseCase;

    private static final Long COMPANY_ID = 1L;
    private static final String USER_ID = "100";
    private static final Long OLD_DEPARTMENT_ID = 10L;
    private static final Long NEW_DEPARTMENT_ID = 20L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 사용자 부서 변경")
    void execute_WithValidUserIdAndDepartmentId_ShouldChangeDepartment() {
        // Given
        User user = User.builder()
                .userId(USER_ID)
                .companyId(COMPANY_ID)
                .userNm("테스트 사용자")
                .deptId(OLD_DEPARTMENT_ID)
                .userStatusCd("ACTIVE")
                .build();

        when(userQueryPort.findByUserId(USER_ID)).thenReturn(Optional.of(user));

        // When
        UserResponse result = changeUserDepartmentUseCase.execute(USER_ID, NEW_DEPARTMENT_ID);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getUserId()).isEqualTo(USER_ID);
        // User.changeDepartment() 호출로 departmentId 변경 확인
        assertThat(user.getDeptId()).isEqualTo(NEW_DEPARTMENT_ID);

        verify(userQueryPort, times(1)).findByUserId(USER_ID);
    }

    @Test
    @DisplayName("예외: 존재하지 않는 사용자 ID로 부서 변경 시 USER_NOT_FOUND")
    void execute_WithNonExistentUserId_ShouldThrowUserNotFound() {
        // Given
        String nonExistentUserId = "999";
        when(userQueryPort.findByUserId(nonExistentUserId)).thenReturn(Optional.empty());

        // When & Then
        assertThatThrownBy(() -> changeUserDepartmentUseCase.execute(nonExistentUserId, NEW_DEPARTMENT_ID))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.USER_NOT_FOUND);
                });

        verify(userQueryPort, times(1)).findByUserId(nonExistentUserId);
    }
}
