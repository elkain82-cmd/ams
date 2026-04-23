package com.ams.domain.user.service;

import com.ams.domain.department.application.FindDepartmentMembersUseCase;
import com.ams.domain.department.domain.Department;
import com.ams.domain.department.repository.DepartmentRepository;
import com.ams.domain.user.application.ChangeUserDepartmentUseCase;
import com.ams.domain.user.application.CheckUserIdAvailabilityUseCase;
import com.ams.domain.user.application.CreateUserUseCase;
import com.ams.domain.user.application.FindUserUseCase;
import com.ams.domain.user.application.FindUsersUseCase;
import com.ams.domain.user.application.GenerateEmployeeNumberUseCase;
import com.ams.domain.user.application.UpdateUserUseCase;
import com.ams.domain.user.dto.CreateUserRequest;
import com.ams.domain.user.dto.UpdateUserRequest;
import com.ams.domain.user.dto.UserResponse;
import com.ams.global.common.paging.PageQuery;
import com.ams.global.common.response.PageResponse;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.time.LocalDate;

/**
 * 사용자 서비스 (Facade)
 * 
 * Why: Controller 변경 최소화를 위해 기존 Service 시그니처를 유지하되,
 * 내부 구현은 각 UseCase로 위임한다.
 * 트랜잭션 경계는 UseCase에서 관리하므로 이 클래스에는 @Transactional이 없다.
 * 
 * PR5: application 레이어에서 Spring Data 타입(Pageable)을 완전히 격리하기 위해
 * service 패키지로 분리. Controller → Service(Pageable→PageQuery 변환) → UseCase(도메인 타입만)
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final FindUsersUseCase findUsersUseCase;
    private final CheckUserIdAvailabilityUseCase checkUserIdAvailabilityUseCase;
    private final FindUserUseCase findUserUseCase;
    private final CreateUserUseCase createUserUseCase;
    private final UpdateUserUseCase updateUserUseCase;
    private final GenerateEmployeeNumberUseCase generateEmployeeNumberUseCase;
    private final ChangeUserDepartmentUseCase changeUserDepartmentUseCase;
    private final FindDepartmentMembersUseCase findDepartmentMembersUseCase;
    private final DepartmentRepository departmentRepository;
    private final TenantProvider tenantProvider;

    /**
     * 임직원 목록 조회 (페이징, 검색, 부서 필터 지원).
     * deptId 지정 시 해당 부서 및 하위 조직 임직원만 조회.
     *
     * @param keyword 검색어 (이름, ID, 사번)
     * @param pageable 페이징 정보
     * @param deptId 부서 필터 (null이면 전사, 지정 시 해당 부서+하위 조직만)
     * @return 임직원 목록
     */
    public PageResponse<UserResponse> getEmployees(String keyword, Pageable pageable, Long deptId) {
        PageQuery pageQuery = PageQuery.from(pageable);
        List<Long> deptIds = resolveDeptIdToDeptIds(deptId);
        return findUsersUseCase.execute(keyword, pageQuery, deptIds);
    }

    /**
     * 부서 ID를 해당 부서 + 하위 조직 ID 목록으로 변환 (depthPath 기반).
     * null이면 null 반환(전사), 해당 부서 없거나 회사 불일치 시 빈 리스트.
     */
    private List<Long> resolveDeptIdToDeptIds(Long deptId) {
        if (deptId == null) {
            return null;
        }
        Long companyId = tenantProvider.getCompanyId();
        Optional<Department> deptOpt = departmentRepository.findById(deptId);
        if (deptOpt.isEmpty() || !companyId.equals(deptOpt.get().getCompanyId())) {
            return List.of();
        }
        Department dept = deptOpt.get();
        String pathPrefix = dept.getDepthPath();
        if (pathPrefix == null || pathPrefix.isBlank()) {
            return List.of(deptId);
        }
        List<Long> deptIds = new ArrayList<>();
        for (Department d : departmentRepository.findByDepthPathStartingWith(companyId, pathPrefix)) {
            deptIds.add(d.getDeptId());
        }
        return deptIds;
    }

    /**
     * 임직원 상세 조회
     * 
     * @param userId 사용자 ID
     * @return 임직원 정보
     */
    public UserResponse getEmployee(String userId) {
        return findUserUseCase.execute(userId);
    }

    /**
     * 임직원 생성
     * 
     * @param request 사용자 생성 요청
     * @return 생성된 임직원 정보
     */
    public UserResponse createEmployee(CreateUserRequest request) {
        return createUserUseCase.execute(request);
    }

    /**
     * 임직원 수정
     * 
     * @param userId 사용자 ID
     * @param request 사용자 수정 요청
     * @return 수정된 임직원 정보
     */
    public UserResponse updateEmployee(String userId, UpdateUserRequest request) {
        return updateUserUseCase.execute(userId, request);
    }

    /**
     * 로그인 ID 사용 가능 여부 확인
     */
    public boolean isUserIdAvailable(String userId) {
        return checkUserIdAvailabilityUseCase.execute(userId);
    }

    /**
     * 입사일 기준 다음 사번 생성
     */
    public String generateNextEmployeeNumber(LocalDate joinDate) {
        return generateEmployeeNumberUseCase.execute(joinDate);
    }

    /**
     * 부서별 구성원 목록 조회
     * 
     * Why: DepartmentController에서 호출하지만, Controller 변경을 피하기 위해
     * UserService에서 메서드를 유지하고 내부적으로 Department 모듈의 UseCase를 위임 호출한다.
     * 
     * @param departmentId 부서 ID
     * @param keyword 검색어 (선택)
     * @return 구성원 목록
     */
    public List<UserResponse> getDepartmentMembers(Long departmentId, String keyword) {
        return findDepartmentMembersUseCase.execute(departmentId, keyword);
    }

    /**
     * 구성원 부서 이동
     * 
     * @param userId 사용자 ID
     * @param newDepartmentId 새 부서 ID
     * @return 업데이트된 사용자 정보
     */
    public UserResponse changeDepartment(String userId, Long newDepartmentId) {
        return changeUserDepartmentUseCase.execute(userId, newDepartmentId);
    }
}
