package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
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

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

/**
 * DeleteDepartmentUseCase 단위 테스트
 * - 부서 삭제 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class DeleteDepartmentUseCaseTest {

    @Mock
    private DepartmentQueryPort departmentQueryPort;

    @Mock
    private DepartmentCommandPort departmentCommandPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private DeleteDepartmentUseCase deleteDepartmentUseCase;

    private static final Long COMPANY_ID = 1L;
    private static final Long DEPARTMENT_ID = 10L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 하위 조직/멤버 없는 부서 삭제")
    void execute_WithValidDepartment_ShouldDelete() {
        // Given
        Department department = Department.builder()
                .deptId(DEPARTMENT_ID)
                .companyId(COMPANY_ID)
                .deptNm("삭제대상팀")
                .deptCd("DELETE-TEAM")
                .parentDeptId(1L)
                .depth(1)
                .depthPath("/1/10/")
                .sortOrd(0)
                .build();

        when(departmentQueryPort.findById(DEPARTMENT_ID)).thenReturn(Optional.of(department));
        when(departmentQueryPort.countByParentDeptId(DEPARTMENT_ID)).thenReturn(0);
        when(departmentQueryPort.countMembersByDeptId(DEPARTMENT_ID)).thenReturn(0);

        // When
        deleteDepartmentUseCase.execute(DEPARTMENT_ID);

        // Then
        verify(departmentQueryPort, times(1)).findById(DEPARTMENT_ID);
        verify(departmentQueryPort, times(1)).countByParentDeptId(DEPARTMENT_ID);
        verify(departmentQueryPort, times(1)).countMembersByDeptId(DEPARTMENT_ID);
        verify(departmentCommandPort, times(1)).delete(department);
    }

    @Test
    @DisplayName("예외: 하위 조직이 있는 부서 삭제 시 DEPARTMENT_HAS_CHILDREN")
    void execute_WithChildDepartments_ShouldThrowHasChildren() {
        // Given
        Department department = Department.builder()
                .deptId(DEPARTMENT_ID)
                .companyId(COMPANY_ID)
                .deptNm("상위팀")
                .deptCd("PARENT-TEAM")
                .parentDeptId(null)
                .depth(0)
                .depthPath("/10/")
                .sortOrd(0)
                .build();

        when(departmentQueryPort.findById(DEPARTMENT_ID)).thenReturn(Optional.of(department));
        when(departmentQueryPort.countByParentDeptId(DEPARTMENT_ID)).thenReturn(3);  // 하위 조직 존재

        // When & Then
        assertThatThrownBy(() -> deleteDepartmentUseCase.execute(DEPARTMENT_ID))
                .isInstanceOf(BusinessException.class)
                .satisfies(exception -> {
                    BusinessException businessException = (BusinessException) exception;
                    assertThat(businessException.getErrorCode()).isEqualTo(BaseResponseCode.DEPARTMENT_HAS_CHILDREN);
                });

        verify(departmentQueryPort, times(1)).findById(DEPARTMENT_ID);
        verify(departmentQueryPort, times(1)).countByParentDeptId(DEPARTMENT_ID);
        verify(departmentCommandPort, never()).delete(any(Department.class));
    }
}
