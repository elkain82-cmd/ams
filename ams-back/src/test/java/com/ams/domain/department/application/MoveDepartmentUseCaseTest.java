package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.dto.MoveDepartmentRequest;
import com.ams.domain.department.port.DepartmentCommandPort;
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

import org.springframework.test.util.ReflectionTestUtils;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

/**
 * MoveDepartmentUseCase 단위 테스트
 * - 부서 이동 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class MoveDepartmentUseCaseTest {

    @Mock
    private DepartmentQueryPort departmentQueryPort;

    @Mock
    private DepartmentCommandPort departmentCommandPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private MoveDepartmentUseCase moveDepartmentUseCase;

    private static final Long COMPANY_ID = 1L;
    private static final Long DEPARTMENT_ID = 10L;
    private static final Long NEW_PARENT_ID = 20L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 부서를 다른 부모 아래로 이동")
    void execute_WithValidRequest_ShouldMoveDepartment() {
        // Given
        Department department = Department.builder()
                .deptId(DEPARTMENT_ID)
                .companyId(COMPANY_ID)
                .deptNm("개발팀")
                .deptCd("DEV")
                .parentDeptId(1L)
                .depth(1)
                .depthPath("/1/10/")
                .sortOrd(0)
                .build();

        Department newParent = Department.builder()
                .deptId(NEW_PARENT_ID)
                .companyId(COMPANY_ID)
                .deptNm("경영지원본부")
                .deptCd("MGMT")
                .parentDeptId(null)
                .depth(0)
                .depthPath("/20/")
                .sortOrd(0)
                .build();

        MoveDepartmentRequest request = new MoveDepartmentRequest();
        ReflectionTestUtils.setField(request, "newParentDeptId", NEW_PARENT_ID);

        when(departmentQueryPort.findById(DEPARTMENT_ID)).thenReturn(Optional.of(department));
        when(departmentQueryPort.findById(NEW_PARENT_ID)).thenReturn(Optional.of(newParent));
        when(departmentQueryPort.findMaxSortOrdByParentDeptId(COMPANY_ID, NEW_PARENT_ID)).thenReturn(0);

        // When
        DepartmentResponse result = moveDepartmentUseCase.execute(DEPARTMENT_ID, request);

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getDeptId()).isEqualTo(DEPARTMENT_ID);
        assertThat(department.getParentDeptId()).isEqualTo(NEW_PARENT_ID);

        verify(departmentQueryPort, times(1)).findById(DEPARTMENT_ID);
        verify(departmentQueryPort, times(1)).findById(NEW_PARENT_ID);
    }

    @Test
    @DisplayName("예외: 자기 자신으로 이동 시 DEPARTMENT_INVALID_MOVE")
    void execute_WithSelfAsParent_ShouldThrowInvalidMove() {
        // Given
        Department department = Department.builder()
                .deptId(DEPARTMENT_ID)
                .companyId(COMPANY_ID)
                .deptNm("개발팀")
                .deptCd("DEV")
                .parentDeptId(1L)
                .depth(1)
                .depthPath("/1/10/")
                .sortOrd(0)
                .build();

        MoveDepartmentRequest request = new MoveDepartmentRequest();
        ReflectionTestUtils.setField(request, "newParentDeptId", DEPARTMENT_ID);  // 자기 자신을 부모로 설정

        when(departmentQueryPort.findById(DEPARTMENT_ID)).thenReturn(Optional.of(department));

        // When & Then
        assertThatThrownBy(() -> moveDepartmentUseCase.execute(DEPARTMENT_ID, request))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.DEPARTMENT_INVALID_MOVE);
                });
    }
}
