package com.ams.domain.common.code;

import com.ams.global.common.response.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 공통코드 API Controller (MES 구조)
 */
@Tag(name = "CommonCode", description = "공통코드 API")
@RestController
@RequestMapping("/api/common-codes")
@RequiredArgsConstructor
public class ComCdController {
    
    private final ComCdService comCdService;
    
    @Operation(summary = "코드 그룹별 조회", description = "특정 코드 그룹의 코드 상세 목록을 조회합니다.")
    @GetMapping("/{grpCd}")
    public ResponseEntity<ApiResponse> getCodesByGroup(@PathVariable String grpCd) {
        List<ComCdDtl> codes = comCdService.getCodesByGroup(grpCd);
        List<ComCdDto> dtos = codes.stream()
            .map(ComCdDto::from)
            .collect(Collectors.toList());
        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(dtos));
    }
    
    @Operation(summary = "여러 코드 그룹 조회", description = "여러 코드 그룹의 코드를 한 번에 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse> getMultipleCodeGroups(
        @RequestParam List<String> grpCds) {
        
        Map<String, List<ComCdDto>> result = grpCds.stream()
            .collect(Collectors.toMap(
                grpCd -> grpCd,
                grpCd -> comCdService.getCodesByGroup(grpCd).stream()
                    .map(ComCdDto::from)
                    .collect(Collectors.toList())
            ));

        return ResponseEntity.status(HttpStatus.OK).body(ApiResponse.of(result));
    }
    
    /**
     * 공통코드 DTO
     */
    public record ComCdDto(
        String grpCd,
        String dtlCd,
        String dtlNm,
        String dtlNmEn,
        Integer sortNo,
        String useYn
    ) {
        public static ComCdDto from(ComCdDtl code) {
            return new ComCdDto(
                code.getGrpCd(),
                code.getDtlCd(),
                code.getDtlNm(),
                code.getDtlNmEn(),
                code.getSortNo(),
                code.getUseYn()
            );
        }
    }
}
