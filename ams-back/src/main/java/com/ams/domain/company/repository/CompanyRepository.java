package com.ams.domain.company.repository;

import com.ams.domain.company.domain.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    
    /**
     * 회사 코드로 조회
     */
    Optional<Company> findByCompanyCd(String companyCd);
    
    /**
     * 회사 코드 존재 여부 확인
     */
    boolean existsByCompanyCd(String companyCd);
    
    /**
     * 활성화된 회사만 조회
     */
    Optional<Company> findByCompanyIdAndIsActiveTrue(Long companyId);
}
