package com.ams.domain.position.api;

import com.ams.domain.position.application.PositionService;
import com.ams.domain.position.dto.PositionRequest;
import com.ams.domain.position.dto.PositionResponse;
import com.ams.global.common.response.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 직위 API 컨트롤러
 */
@Tag(name = "Position", description = "직위 관리 API")
@RestController
@RequestMapping("/api/positions")
@RequiredArgsConstructor
public class PositionController {
    
    private final PositionService positionService;
    
    @Operation(summary = "직위 목록 조회", description = "회사의 직위 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<PositionResponse>>> getPositions() {
        List<PositionResponse> positions = positionService.getPositions();
        return ResponseEntity.ok(ApiResponse.of(positions));
    }
    
    @Operation(summary = "레벨별 그룹 직위 조회", description = "회사의 직위를 레벨별로 그룹화하여 조회합니다.")
    @GetMapping("/grouped")
    public ResponseEntity<ApiResponse<List<PositionResponse.Grouped>>> getGroupedPositions() {
        List<PositionResponse.Grouped> positions = positionService.getGroupedPositions();
        return ResponseEntity.ok(ApiResponse.of(positions));
    }
    
    @Operation(summary = "직위 상세 조회", description = "특정 직위의 상세 정보를 조회합니다.")
    @GetMapping("/{positionId}")
    public ResponseEntity<ApiResponse<PositionResponse>> getPosition(
            @PathVariable Long positionId) {
        PositionResponse position = positionService.getPosition(positionId);
        return ResponseEntity.ok(ApiResponse.of(position));
    }
    
    @Operation(summary = "직위 생성", description = "새로운 직위를 생성합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<PositionResponse>> createPosition(
            @Valid @RequestBody PositionRequest.Create request) {
        PositionResponse position = positionService.createPosition(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.of(position));
    }
    
    @Operation(summary = "직위 수정", description = "직위 정보를 수정합니다.")
    @PutMapping("/{positionId}")
    public ResponseEntity<ApiResponse<PositionResponse>> updatePosition(
            @PathVariable Long positionId,
            @Valid @RequestBody PositionRequest.Update request) {
        PositionResponse position = positionService.updatePosition(positionId, request);
        return ResponseEntity.ok(ApiResponse.of(position));
    }
    
    @Operation(summary = "직위 삭제", description = "직위를 삭제합니다. 해당 직위를 사용 중인 직원이 있으면 삭제할 수 없습니다.")
    @DeleteMapping("/{positionId}")
    public ResponseEntity<Void> deletePosition(
            @PathVariable Long positionId) {
        positionService.deletePosition(positionId);
        return ResponseEntity.noContent().build();
    }
}
