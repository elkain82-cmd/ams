package com.ams.domain.user.application;

import com.ams.domain.mail.application.ProvisionMailAccountUseCase;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.CreateUserRequest;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserCommandPort;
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
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CreateUserUseCaseTest {

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private UserCommandPort userCommandPort;

    @Mock
    private ProvisionMailAccountUseCase provisionMailAccountUseCase;

    @Mock
    private TenantProvider tenantProvider;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private CreateUserUseCase createUserUseCase;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(1L);
    }

    @Test
    @DisplayName("성공: 사용자 생성 시 메일 계정 프로비저닝 호출")
    void execute_WithValidRequest_ShouldProvisionMailAccount() {
        CreateUserRequest request = baseRequest("testuser", "테스트 사용자");
        ReflectionTestUtils.setField(request, "password", "plain");

        when(userQueryPort.existsByUserId("testuser")).thenReturn(false);
        when(passwordEncoder.encode("plain")).thenReturn("encoded");
        when(userCommandPort.save(any(User.class))).thenReturn(User.builder()
                .id(10L)
                .companyId(1L)
                .userId("testuser")
                .userNm("테스트 사용자")
                .userStatusCd("ACTIVE")
                .build());

        UserResponse response = createUserUseCase.execute(request);

        assertThat(response.getUserId()).isEqualTo("testuser");
        verify(provisionMailAccountUseCase, times(1)).execute("testuser", "테스트 사용자");
    }

    @Test
    @DisplayName("예외: 사용자 ID 중복 시 USER_ID_DUPLICATE")
    void execute_WithDuplicateUserId_ShouldThrow() {
        CreateUserRequest request = baseRequest("dupUser", "중복 사용자");
        when(userQueryPort.existsByUserId("dupUser")).thenReturn(true);

        assertThatThrownBy(() -> createUserUseCase.execute(request))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.USER_ID_DUPLICATE);
                });

        verify(userCommandPort, never()).save(any());
        verify(provisionMailAccountUseCase, never()).execute(any(), any());
    }

    @Test
    @DisplayName("엣지: 비밀번호 미입력 시 기본 비밀번호 사용")
    void execute_WithEmptyPassword_ShouldUseDefaultPassword() {
        CreateUserRequest request = baseRequest("nopass", "비밀번호 없음");
        ReflectionTestUtils.setField(request, "password", " ");

        when(userQueryPort.existsByUserId("nopass")).thenReturn(false);
        when(passwordEncoder.encode("gksdud01!")).thenReturn("encoded");
        when(userCommandPort.save(any(User.class))).thenReturn(User.builder()
                .id(20L)
                .companyId(1L)
                .userId("nopass")
                .userNm("비밀번호 없음")
                .userStatusCd("ACTIVE")
                .build());

        createUserUseCase.execute(request);

        verify(passwordEncoder, times(1)).encode("gksdud01!");
    }

    private CreateUserRequest baseRequest(String loginId, String userNm) {
        CreateUserRequest request = new CreateUserRequest();
        ReflectionTestUtils.setField(request, "loginId", loginId);
        ReflectionTestUtils.setField(request, "userNm", userNm);
        return request;
    }
}
