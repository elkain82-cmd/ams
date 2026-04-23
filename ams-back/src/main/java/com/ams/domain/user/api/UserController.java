package com.ams.domain.user.api;

import com.ams.domain.user.service.UserService;
import com.ams.domain.user.dto.CreateUserRequest;
import com.ams.domain.user.dto.UpdateUserRequest;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.dto.NextEmployeeNumberResponse;
import com.ams.domain.user.dto.UserIdAvailabilityResponse;
import com.ams.global.common.response.ApiResponse;
import com.ams.global.common.response.PageResponse;
import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalDate;

/**
 * 사용자 API Controller
 */
@Tag(name = "User", description = "사용자(임직원) API")
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    
    private final UserService userService;
    
    @Operation(
        summary = "임직원 목록 조회",
        description = "페이징, 검색, 부서 필터를 지원합니다. deptId 지정 시 해당 부서 및 하위 조직 임직원만 조회합니다."
    )
    @GetMapping
    public ResponseEntity<ApiResponse> getEmployees(
        @Parameter(description = "검색어 (이름, ID, 사번)", example = "홍길동")
        @RequestParam(required = false) String keyword,
        @Parameter(description = "부서 필터 (지정 시 해당 부서+하위 조직만)", example = "1")
        @RequestParam(required = false) Long deptId,
        @Parameter(description = "페이지 번호 (0부터 시작)", example = "0")
        @RequestParam(defaultValue = "0") int page,
        @Parameter(description = "페이지 크기", example = "20")
        @RequestParam(defaultValue = "20") int size,
        @Parameter(description = "정렬 기준 (기본값: name,asc)", example = "name,asc")
        @RequestParam(defaultValue = "name,asc") String sort
    ) {
        String[] sortParams = sort.split(",");
        String sortField = sortParams[0];
        Sort.Direction direction = sortParams.length > 1 && "desc".equalsIgnoreCase(sortParams[1])
            ? Sort.Direction.DESC
            : Sort.Direction.ASC;

        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortField));

        PageResponse<UserResponse> result = userService.getEmployees(keyword, pageable, deptId);

        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(result));
    }
    
    @Operation(
        summary = "임직원 상세 조회", 
        description = "특정 임직원의 상세 정보를 조회합니다."
    )
    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse> getEmployee(
        @Parameter(description = "사용자 로그인 ID", example = "dain21c")
        @PathVariable String userId
    ) {
        UserResponse user = userService.getEmployee(userId);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(user));
    }
    
    @Operation(
        summary = "임직원 생성",
        description = "새로운 임직원을 생성합니다."
    )
    @PostMapping
    public ResponseEntity<ApiResponse> createEmployee(
        @Valid @RequestBody CreateUserRequest request
    ) {
        UserResponse user = userService.createEmployee(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(user));
    }
    
    @Operation(
        summary = "임직원 수정",
        description = "임직원 정보를 수정합니다."
    )
    @PutMapping("/{userId}")
    public ResponseEntity<ApiResponse> updateEmployee(
        @Parameter(description = "사용자 ID", example = "1")
        @PathVariable String userId,
        @Valid @RequestBody UpdateUserRequest request
    ) {
        UserResponse user = userService.updateEmployee(userId, request);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(user));
    }

    @Operation(
        summary = "다음 사번 생성",
        description = "입사일 기준으로 다음 사번을 생성합니다. 규칙: YYYYAXXX"
    )
    @GetMapping("/next-emp-no")
    public ResponseEntity<ApiResponse> generateNextEmployeeNumber(
        @Parameter(description = "입사일 (YYYY-MM-DD)", example = "2026-03-11")
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate joinDate
    ) {
        String nextEmpNo = userService.generateNextEmployeeNumber(joinDate);
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(new NextEmployeeNumberResponse(nextEmpNo)));
    }

    @Operation(
        summary = "ID 중복 확인",
        description = "입력한 로그인 ID(USER_ID)의 중복 여부를 확인합니다."
    )
    @GetMapping("/check-user-id")
    public ResponseEntity<ApiResponse> checkUserId(
        @Parameter(description = "로그인 ID", example = "ams01")
        @RequestParam String userId
    ) {
        boolean available = userService.isUserIdAvailable(userId.trim());
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(new UserIdAvailabilityResponse(available)));
    }
}

