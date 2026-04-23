package com.ams.domain.department.application;

import com.ams.domain.department.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 부서(조직) 서비스 (Facade)
 * 
 * Why: Controller 변경 최소화를 위해 기존 Service 시그니처를 유지하되,
 * 내부 구현은 각 UseCase로 위임한다.
 * 트랜잭션 경계는 UseCase에서 관리하므로 이 클래스에는 @Transactional이 없다.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final FindOrganizationTreeUseCase findOrganizationTreeUseCase;
    private final FindDepartmentUseCase findDepartmentUseCase;
    private final FindChildDepartmentsUseCase findChildDepartmentsUseCase;
    private final CreateDepartmentUseCase createDepartmentUseCase;
    private final UpdateDepartmentUseCase updateDepartmentUseCase;
    private final MoveDepartmentUseCase moveDepartmentUseCase;
    private final ReorderDepartmentsUseCase reorderDepartmentsUseCase;
    private final DeleteDepartmentUseCase deleteDepartmentUseCase;
    private final SetDepartmentManagerUseCase setDepartmentManagerUseCase;
    private final RemoveDepartmentManagerUseCase removeDepartmentManagerUseCase;

    /**
     * 조직 트리 조회
     */
    public List<DepartmentResponse> getOrganizationTree() {
        return findOrganizationTreeUseCase.execute();
    }

    /**
     * 단일 부서 상세 조회
     */
    public DepartmentResponse getDepartment(Long departmentId) {
        return findDepartmentUseCase.execute(departmentId);
    }

    /**
     * 특정 부서의 자식 부서 목록 조회
     */
    public List<DepartmentResponse> getChildDepartments(Long parentId) {
        return findChildDepartmentsUseCase.execute(parentId);
    }

    /**
     * 부서 생성
     */
    public DepartmentResponse createDepartment(CreateDepartmentRequest request) {
        return createDepartmentUseCase.execute(request);
    }

    /**
     * 부서 정보 수정
     */
    public DepartmentResponse updateDepartment(Long departmentId, UpdateDepartmentRequest request) {
        return updateDepartmentUseCase.execute(departmentId, request);
    }

    /**
     * 부서 이동 (부모 조직 변경)
     */
    public DepartmentResponse moveDepartment(Long departmentId, MoveDepartmentRequest request) {
        return moveDepartmentUseCase.execute(departmentId, request);
    }

    /**
     * 부서 순서 변경
     */
    public void reorderDepartments(Long parentId, ReorderDepartmentRequest request) {
        reorderDepartmentsUseCase.execute(parentId, request);
    }

    /**
     * 부서 삭제
     */
    public void deleteDepartment(Long departmentId) {
        deleteDepartmentUseCase.execute(departmentId);
    }

    /**
     * 조직장 선임
     */
    public DepartmentResponse setManager(Long departmentId, String userId) {
        return setDepartmentManagerUseCase.execute(departmentId, userId);
    }

    /**
     * 조직장 해제
     */
    public DepartmentResponse removeManager(Long departmentId) {
        return removeDepartmentManagerUseCase.execute(departmentId);
    }
}
