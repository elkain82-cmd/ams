package com.ams.domain.position.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 직위 요청 DTO
 */
public class PositionRequest {
    
    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    @Schema(description = "직위 생성 요청")
    public static class Create {
        
        @NotBlank(message = "직위명은 필수입니다.")
        @Size(max = 50, message = "직위명은 50자 이내여야 합니다.")
        @Schema(description = "직위명", example = "과장")
        private String name;
        
        @NotNull(message = "등급은 필수입니다.")
        @Min(value = 1, message = "등급은 1 이상이어야 합니다.")
        @Schema(description = "등급 (1부터 시작)", example = "4")
        private Integer level;
    }
    
    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    @Schema(description = "직위 수정 요청")
    public static class Update {
        
        @NotBlank(message = "직위명은 필수입니다.")
        @Size(max = 50, message = "직위명은 50자 이내여야 합니다.")
        @Schema(description = "직위명", example = "과장")
        private String name;
        
        @NotNull(message = "등급은 필수입니다.")
        @Min(value = 1, message = "등급은 1 이상이어야 합니다.")
        @Schema(description = "등급", example = "4")
        private Integer level;
    }
}

