package com.ams.domain.department.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 부서 이동 요청 DTO
 */
@Getter
@NoArgsConstructor
public class MoveDepartmentRequest {
    
    @NotNull(message = "이동할 부모 조직 ID는 필수입니다.")
    private Long newParentDeptId;
    
    private Integer sortOrd;
}

