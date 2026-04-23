package com.ams.domain.company.api;

import com.ams.domain.company.application.CompanyService;
import com.ams.domain.company.dto.CompanyRequest;
import com.ams.domain.company.dto.CompanyResponse;
import com.ams.global.common.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 회사 API 컨트롤러
 */
@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyController {
    
    private final CompanyService companyService;
    
    /**
     * 회사 목록 조회
     */
    @GetMapping
    public ApiResponse<List<CompanyResponse>> findAll() {
        return ApiResponse.of(companyService.findAll());
    }
    
    /**
     * 회사 조회
     */
    @GetMapping("/{companyId}")
    public ApiResponse<CompanyResponse> findById(@PathVariable Long companyId) {
        return ApiResponse.of(companyService.findById(companyId));
    }
    
    /**
     * 회사 코드로 조회
     */
    @GetMapping("/code/{companyCd}")
    public ApiResponse<CompanyResponse> findByCompanyCd(@PathVariable String companyCd) {
        return ApiResponse.of(companyService.findByCompanyCd(companyCd));
    }
    
    /**
     * 회사 생성
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CompanyResponse> create(@Valid @RequestBody CompanyRequest request) {
        return ApiResponse.of(companyService.create(request));
    }
    
    /**
     * 회사 수정
     */
    @PutMapping("/{companyId}")
    public ApiResponse<CompanyResponse> update(
            @PathVariable Long companyId,
            @Valid @RequestBody CompanyRequest request) {
        return ApiResponse.of(companyService.update(companyId, request));
    }
    
    /**
     * 회사 삭제
     */
    @DeleteMapping("/{companyId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ApiResponse<Void> delete(@PathVariable Long companyId) {
        companyService.delete(companyId);
        return ApiResponse.empty();
    }
    
    /**
     * 회사 활성화
     */
    @PatchMapping("/{companyId}/activate")
    public ApiResponse<Void> activate(@PathVariable Long companyId) {
        companyService.activate(companyId);
        return ApiResponse.empty();
    }
    
    /**
     * 회사 비활성화
     */
    @PatchMapping("/{companyId}/deactivate")
    public ApiResponse<Void> deactivate(@PathVariable Long companyId) {
        companyService.deactivate(companyId);
        return ApiResponse.empty();
    }
}
