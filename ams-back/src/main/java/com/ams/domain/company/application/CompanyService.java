package com.ams.domain.company.application;

import com.ams.domain.company.domain.Company;
import com.ams.domain.company.dto.CompanyRequest;
import com.ams.domain.company.dto.CompanyResponse;
import com.ams.domain.company.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 회사 서비스
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CompanyService {
    
    private final CompanyRepository companyRepository;
    
    /**
     * 회사 목록 조회
     */
    public List<CompanyResponse> findAll() {
        return companyRepository.findAll().stream()
                .map(CompanyResponse::from)
                .collect(Collectors.toList());
    }
    
    /**
     * 회사 조회
     */
    public CompanyResponse findById(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyId));
        return CompanyResponse.from(company);
    }
    
    /**
     * 회사 코드로 조회
     */
    public CompanyResponse findByCompanyCd(String companyCd) {
        Company company = companyRepository.findByCompanyCd(companyCd)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyCd));
        return CompanyResponse.from(company);
    }
    
    /**
     * 회사 생성
     */
    @Transactional
    public CompanyResponse create(CompanyRequest request) {
        // 회사 코드 중복 확인
        if (companyRepository.existsByCompanyCd(request.getCompanyCd())) {
            throw new IllegalArgumentException("이미 존재하는 회사 코드입니다: " + request.getCompanyCd());
        }
        
        Company company = Company.builder()
                .companyNm(request.getCompanyNm())
                .companyCd(request.getCompanyCd())
                .companyAddr(request.getCompanyAddr())
                .companyPhone(request.getCompanyPhone())
                .companyEmail(request.getCompanyEmail())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();
        
        Company saved = companyRepository.save(company);
        return CompanyResponse.from(saved);
    }
    
    /**
     * 회사 수정
     */
    @Transactional
    public CompanyResponse update(Long companyId, CompanyRequest request) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyId));
        
        // 회사 코드 변경 시 중복 확인
        if (request.getCompanyCd() != null && !company.getCompanyCd().equals(request.getCompanyCd())) {
            if (companyRepository.existsByCompanyCd(request.getCompanyCd())) {
                throw new IllegalArgumentException("이미 존재하는 회사 코드입니다: " + request.getCompanyCd());
            }
        }
        
        company.update(
                request.getCompanyNm(),
                request.getCompanyCd(),
                request.getCompanyAddr(),
                request.getCompanyPhone(),
                request.getCompanyEmail(),
                request.getIsActive()
        );
        
        return CompanyResponse.from(company);
    }
    
    /**
     * 회사 삭제
     */
    @Transactional
    public void delete(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyId));
        companyRepository.delete(company);
    }
    
    /**
     * 회사 활성화
     */
    @Transactional
    public void activate(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyId));
        company.activate();
    }
    
    /**
     * 회사 비활성화
     */
    @Transactional
    public void deactivate(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new IllegalArgumentException("회사를 찾을 수 없습니다: " + companyId));
        company.deactivate();
    }
}
