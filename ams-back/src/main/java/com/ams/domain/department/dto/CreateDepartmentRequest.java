package com.ams.domain.department.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 부서 생성 요청 DTO
 */
@Getter
@NoArgsConstructor
public class CreateDepartmentRequest {
    
    private Long parentDeptId;
    
    @NotBlank(message = "부서명은 필수입니다.")
    @Size(max = 100, message = "부서명은 100자 이하여야 합니다.")
    private String deptNm;
    
    @NotBlank(message = "부서코드는 필수입니다.")
    @Size(max = 50, message = "부서코드는 50자 이하여야 합니다.")
    private String deptCd;
    
    private String managerId;
    
    private Integer sortOrd;
}

