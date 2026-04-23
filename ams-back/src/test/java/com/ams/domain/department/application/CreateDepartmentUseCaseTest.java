package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.CreateDepartmentRequest;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentCommandPort;
import com.ams.domain.department.port.DepartmentQueryPort;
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

import org.springframework.test.util.ReflectionTestUtils;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * CreateDepartmentUseCase 단위 테스트
 * - 부서 생성 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class CreateDepartmentUseCaseTest {

    @Mock
    private DepartmentQueryPort departmentQueryPort;

    @Mock
    private DepartmentCommandPort departmentCommandPort;

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private CreateDepartmentUseCase createDepartmentUseCase;

    private static final Long COMPANY_ID = 1L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 루트 부서 생성")
    void execute_WithValidRequest_ShouldCreateDepartment() {
        // Given
        CreateDepartmentRequest request = new CreateDepartmentRequest();
        ReflectionTestUtils.setField(request, "deptNm", "신규팀");
        ReflectionTestUtils.setField(request, "deptCd", "NEW-TEAM");
        ReflectionTestUtils.setField(request, "parentDeptId", null);

        Department savedDepartment = Department.builder()
                .deptId(100L)
                .companyId(COMPANY_ID)
                .deptNm("신규팀")
                .deptCd("NEW-TEAM")
                .parentDeptId(null)
                .depth(0)
                .depthPath("/100/")
                .sortOrd(0)
                .build();

        when(departmentQueryPort.existsByDeptCd("NEW-TEAM")).thenReturn(false);
        when(departmentQueryPort.findMaxSortOrdForRoot(COMPANY_ID)).thenReturn(0);
        when(departmentCommandPort.save(any(Department.class))).thenReturn(savedDepartment);

        // When
        DepartmentResponse result = createDepartmentUseCase.execute(request);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getDeptNm()).isEqualTo("신규팀");
        assertThat(result.getDeptCd()).isEqualTo("NEW-TEAM");

        verify(departmentQueryPort, times(1)).existsByDeptCd("NEW-TEAM");
        verify(departmentCommandPort, atLeastOnce()).save(any(Department.class));
    }

    @Test
    @DisplayName("예외: 중복 코드로 부서 생성 시 DEPARTMENT_CODE_DUPLICATE")
    void execute_WithDuplicateCode_ShouldThrowCodeDuplicate() {
        // Given
        CreateDepartmentRequest request = new CreateDepartmentRequest();
        ReflectionTestUtils.setField(request, "deptNm", "신규팀");
        ReflectionTestUtils.setField(request, "deptCd", "EXISTING-CODE");
        ReflectionTestUtils.setField(request, "parentDeptId", null);

        when(departmentQueryPort.existsByDeptCd("EXISTING-CODE")).thenReturn(true);

        // When & Then
        assertThatThrownBy(() -> createDepartmentUseCase.execute(request))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.DEPARTMENT_CODE_DUPLICATE);
                });

        verify(departmentQueryPort, times(1)).existsByDeptCd("EXISTING-CODE");
        verify(departmentCommandPort, never()).save(any(Department.class));
    }
}
