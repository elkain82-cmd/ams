package com.ams.domain.department.api;

import com.ams.domain.department.application.DepartmentService;
import com.ams.domain.department.dto.*;
import com.ams.domain.user.service.UserService;
import com.ams.domain.user.dto.UserResponse;
import com.ams.global.common.response.ApiResponse;
import com.ams.global.exception.BaseResponseCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 부서(조직) API Controller
 */
@Tag(name = "Department", description = "조직(부서) 관리 API")
@RestController
@RequestMapping("/api/departments")
@RequiredArgsConstructor
public class DepartmentController {
    
    private final DepartmentService departmentService;
    private final UserService userService;
    
    @Operation(
        summary = "조직 트리 조회",
        description = "전체 조직을 트리 구조로 조회합니다. 각 조직에는 조직장 이름과 소속 인원 수가 포함됩니다."
    )
    @GetMapping("/tree")
    public ResponseEntity<ApiResponse> getOrganizationTree() {
        List<DepartmentResponse> tree = departmentService.getOrganizationTree();
        return ResponseEntity.ok(ApiResponse.of(tree));
    }
    
    @Operation(
        summary = "부서 상세 조회",
        description = "특정 부서의 상세 정보를 조회합니다."
    )
    @GetMapping("/{departmentId}")
    public ResponseEntity<ApiResponse> getDepartment(
        @Parameter(description = "부서 ID", example = "1")
        @PathVariable Long departmentId
    ) {
        DepartmentResponse department = departmentService.getDepartment(departmentId);
        return ResponseEntity.ok(ApiResponse.of(department));
    }
    
    @Operation(
        summary = "하위 부서 목록 조회",
        description = "특정 부서의 직접 하위 부서 목록을 조회합니다."
    )
    @GetMapping("/{parentId}/children")
    public ResponseEntity<ApiResponse> getChildDepartments(
        @Parameter(description = "부모 부서 ID", example = "1")
        @PathVariable Long parentId
    ) {
        List<DepartmentResponse> children = departmentService.getChildDepartments(parentId);
        return ResponseEntity.ok(ApiResponse.of(children));
    }
    
    @Operation(
        summary = "부서 생성",
        description = "새로운 부서를 생성합니다. parentId가 null이면 루트 조직으로 생성됩니다."
    )
    @PostMapping
    public ResponseEntity<ApiResponse> createDepartment(
        @Valid @RequestBody CreateDepartmentRequest request
    ) {
        DepartmentResponse department = departmentService.createDepartment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(department));
    }
    
    @Operation(
        summary = "부서 수정",
        description = "기존 부서의 정보(이름, 코드, 조직장 등)를 수정합니다."
    )
    @PutMapping("/{departmentId}")
    public ResponseEntity<ApiResponse> updateDepartment(
        @Parameter(description = "부서 ID", example = "1")
        @PathVariable Long departmentId,
        @Valid @RequestBody UpdateDepartmentRequest request
    ) {
        DepartmentResponse department = departmentService.updateDepartment(departmentId, request);
        return ResponseEntity.ok(ApiResponse.of(department));
    }
    
    @Operation(
        summary = "부서 이동",
        description = "부서를 다른 부모 조직 아래로 이동합니다. 하위 조직들도 함께 이동됩니다."
    )
    @PutMapping("/{departmentId}/move")
    public ResponseEntity<ApiResponse> moveDepartment(
        @Parameter(description = "이동할 부서 ID", example = "2")
        @PathVariable Long departmentId,
        @Valid @RequestBody MoveDepartmentRequest request
    ) {
        DepartmentResponse department = departmentService.moveDepartment(departmentId, request);
        return ResponseEntity.ok(ApiResponse.of(department));
    }
    
    @Operation(
        summary = "부서 순서 변경",
        description = "같은 부모 아래의 부서들의 순서를 변경합니다. departmentIds 배열의 순서대로 orderIndex가 설정됩니다."
    )
    @PutMapping("/reorder")
    public ResponseEntity<ApiResponse> reorderDepartments(
        @Parameter(description = "부모 부서 ID (null이면 루트 레벨)")
        @RequestParam(required = false) Long parentId,
        @Valid @RequestBody ReorderDepartmentRequest request
    ) {
        departmentService.reorderDepartments(parentId, request);
        return ResponseEntity.ok(ApiResponse.of(BaseResponseCode.OK));
    }
    
    @Operation(
        summary = "부서 삭제",
        description = "부서를 삭제합니다. 하위 조직이나 소속 직원이 있으면 삭제할 수 없습니다."
    )
    @DeleteMapping("/{departmentId}")
    public ResponseEntity<ApiResponse> deleteDepartment(
        @Parameter(description = "삭제할 부서 ID", example = "5")
        @PathVariable Long departmentId
    ) {
        departmentService.deleteDepartment(departmentId);
        return ResponseEntity.ok(ApiResponse.of(BaseResponseCode.OK));
    }
    
    // ==================== 구성원 관리 API ====================
    
    @Operation(
        summary = "부서 구성원 목록 조회",
        description = "특정 부서에 소속된 구성원 목록을 조회합니다."
    )
    @GetMapping("/{departmentId}/members")
    public ResponseEntity<ApiResponse> getDepartmentMembers(
        @Parameter(description = "부서 ID", example = "1")
        @PathVariable Long departmentId,
        @Parameter(description = "검색어 (이름, ID)", example = "홍길동")
        @RequestParam(required = false) String keyword
    ) {
        List<UserResponse> members = userService.getDepartmentMembers(departmentId, keyword);
        return ResponseEntity.ok(ApiResponse.of(members));
    }
    
    @Operation(
        summary = "구성원 부서 이동",
        description = "구성원을 다른 부서로 이동합니다."
    )
    @PutMapping("/{departmentId}/members/{userId}")
    public ResponseEntity<ApiResponse> addMemberToDepartment(
        @Parameter(description = "이동할 부서 ID", example = "2")
        @PathVariable Long departmentId,
        @Parameter(description = "구성원 로그인 ID", example = "dain21c")
        @PathVariable String userId
    ) {
        UserResponse user = userService.changeDepartment(userId, departmentId);
        return ResponseEntity.ok(ApiResponse.of(user));
    }
    
    @Operation(
        summary = "조직장 선임",
        description = "해당 부서의 조직장을 선임합니다."
    )
    @PutMapping("/{departmentId}/manager/{userId}")
    public ResponseEntity<ApiResponse> setDepartmentManager(
        @Parameter(description = "부서 ID", example = "1")
        @PathVariable Long departmentId,
        @Parameter(description = "조직장으로 선임할 사용자 로그인 ID", example = "dain21c")
        @PathVariable String userId
    ) {
        DepartmentResponse department = departmentService.setManager(departmentId, userId);
        return ResponseEntity.ok(ApiResponse.of(department));
    }
    
    @Operation(
        summary = "조직장 해제",
        description = "해당 부서의 조직장을 해제합니다."
    )
    @DeleteMapping("/{departmentId}/manager")
    public ResponseEntity<ApiResponse> removeDepartmentManager(
        @Parameter(description = "부서 ID", example = "1")
        @PathVariable Long departmentId
    ) {
        DepartmentResponse department = departmentService.removeManager(departmentId);
        return ResponseEntity.ok(ApiResponse.of(department));
    }
}

