package com.ams.domain.department.application;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.dto.DepartmentResponse;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.user.port.UserQueryPort;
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
 * FindOrganizationTreeUseCase 단위 테스트
 * - 조직 트리 조회 유스케이스 검증
 */
@ExtendWith(MockitoExtension.class)
class FindOrganizationTreeUseCaseTest {

    @Mock
    private DepartmentQueryPort departmentQueryPort;

    @Mock
    private UserQueryPort userQueryPort;

    @Mock
    private TenantProvider tenantProvider;

    @InjectMocks
    private FindOrganizationTreeUseCase findOrganizationTreeUseCase;

    private static final Long COMPANY_ID = 1L;

    @BeforeEach
    void setUp() {
        when(tenantProvider.getCompanyId()).thenReturn(COMPANY_ID);
    }

    @Test
    @DisplayName("성공: 조직 트리 조회 - 계층 구조 반환")
    void execute_ShouldReturnOrganizationTree() {
        // Given
        Department rootDept = Department.builder()
                .deptId(1L)
                .companyId(COMPANY_ID)
                .deptNm("본사")
                .deptCd("HQ")
                .parentDeptId(null)
                .depth(0)
                .depthPath("/1/")
                .sortOrd(0)
                .build();

        Department childDept = Department.builder()
                .deptId(2L)
                .companyId(COMPANY_ID)
                .deptNm("개발팀")
                .deptCd("DEV")
                .parentDeptId(1L)
                .depth(1)
                .depthPath("/1/2/")
                .sortOrd(0)
                .build();

        List<Department> allDepartments = Arrays.asList(rootDept, childDept);

        when(departmentQueryPort.findByCompanyIdOrderByDepthAndSortOrd(COMPANY_ID))
                .thenReturn(allDepartments);
        // Why: 조직장이 없는 테스트이므로 빈 Set으로 조회, findAllById는 호출되지 않음
        when(departmentQueryPort.countMembersIncludingDescendants(rootDept.getDepthPath())).thenReturn(5);
        when(departmentQueryPort.countMembersIncludingDescendants(childDept.getDepthPath())).thenReturn(3);

        // When
        List<DepartmentResponse> result = findOrganizationTreeUseCase.execute();

        // Then
        assertThat(result).isNotNull();
        assertThat(result).hasSize(1);  // 루트만 최상위에
        assertThat(result.get(0).getDeptNm()).isEqualTo("본사");
        assertThat(result.get(0).getChildren()).hasSize(1);
        assertThat(result.get(0).getChildren().get(0).getDeptNm()).isEqualTo("개발팀");

        verify(departmentQueryPort, times(1)).findByCompanyIdOrderByDepthAndSortOrd(COMPANY_ID);
    }
}
