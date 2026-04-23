package com.ams.domain.common.code;

import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * 공통코드 서비스 (MES 구조)
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ComCdService {
    
    private final ComCdDtlRepository comCdDtlRepository;
    private final ComCdGrpRepository comCdGrpRepository;
    
    /**
     * 코드 그룹별 코드 상세 목록 조회 (캐싱)
     */
    @Cacheable(value = "comCodes", key = "#grpCd")
    public List<ComCdDtl> getCodesByGroup(String grpCd) {
        return comCdDtlRepository.findByGrpCdAndUseYnOrderBySortNoAsc(grpCd);
    }
    
    /**
     * 코드명 조회 (한글명)
     */
    public String getCodeName(String grpCd, String dtlCd) {
        return comCdDtlRepository.findByGrpCdAndDtlCd(grpCd, dtlCd)
            .map(ComCdDtl::getDtlNm)
            .orElse(dtlCd);
    }
    
    /**
     * 코드명 조회 (영문명)
     */
    public String getCodeNameEn(String grpCd, String dtlCd) {
        return comCdDtlRepository.findByGrpCdAndDtlCd(grpCd, dtlCd)
            .map(ComCdDtl::getDtlNmEn)
            .orElse(dtlCd);
    }
    
    /**
     * 코드 검증
     */
    public boolean isValidCode(String grpCd, String dtlCd) {
        return comCdDtlRepository.findByGrpCdAndDtlCd(grpCd, dtlCd)
            .map(c -> "Y".equals(c.getUseYn()))
            .orElse(false);
    }
    
    /**
     * 코드 그룹 조회
     */
    public Optional<ComCdGrp> getCodeGroup(String grpCd) {
        return comCdGrpRepository.findByGrpCd(grpCd);
    }
    
    /**
     * 사용 중인 코드 그룹 목록 조회
     */
    public List<ComCdGrp> getActiveCodeGroups() {
        return comCdGrpRepository.findByUseYnOrderByGrpCdAsc("Y");
    }
}
