package com.ams.domain.department.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 부서 순서 변경 요청 DTO
 */
@Getter
@NoArgsConstructor
public class ReorderDepartmentRequest {
    
    @NotNull(message = "부서 ID 목록은 필수입니다.")
    private List<Long> departmentIds;
}

