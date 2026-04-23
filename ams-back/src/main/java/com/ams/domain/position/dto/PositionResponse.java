package com.ams.domain.position.dto;

import com.ams.domain.position.domain.Position;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 직위 응답 DTO
 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "직위 응답")
public class PositionResponse {
    
    @Schema(description = "직위 ID", example = "1")
    private Long posId;
    
    @Schema(description = "직위명", example = "과장")
    private String posNm;
    
    @Schema(description = "등급", example = "4")
    private Integer posLvl;
    
    @Schema(description = "해당 직위 사용 인원 수", example = "5")
    private Integer memberCount;
    
    /**
     * 엔티티 -> DTO 변환
     */
    public static PositionResponse from(Position position) {
        return PositionResponse.builder()
                .posId(position.getPosId())
                .posNm(position.getPosNm())
                .posLvl(position.getPosLvl())
                .memberCount(0)
                .build();
    }
    
    /**
     * 엔티티 -> DTO 변환 (멤버 수 포함)
     */
    public static PositionResponse from(Position position, int memberCount) {
        return PositionResponse.builder()
                .posId(position.getPosId())
                .posNm(position.getPosNm())
                .posLvl(position.getPosLvl())
                .memberCount(memberCount)
                .build();
    }
    
    /**
     * 레벨별 그룹 응답 DTO
     */
    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    @Schema(description = "레벨별 직위 그룹 응답")
    public static class Grouped {
        
        @Schema(description = "등급", example = "4")
        private Integer level;
        
        @Schema(description = "해당 등급의 직위 목록")
        private List<PositionResponse> positions;
    }
}

