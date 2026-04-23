package com.ams.domain.common.code;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 공통코드 상세 Repository
 */
@Repository
public interface ComCdDtlRepository extends JpaRepository<ComCdDtl, ComCdDtl.ComCdDtlId> {
    
    /**
     * 코드 그룹별 코드 상세 목록 조회 (활성화된 것만)
     */
    @Query("SELECT c FROM ComCdDtl c WHERE c.grpCd = :grpCd AND c.useYn = 'Y' ORDER BY c.sortNo ASC, c.dtlCd ASC")
    List<ComCdDtl> findByGrpCdAndUseYnOrderBySortNoAsc(@Param("grpCd") String grpCd);
    
    /**
     * 코드 그룹별 코드 상세 목록 조회 (전체)
     */
    List<ComCdDtl> findByGrpCdOrderBySortNoAsc(String grpCd);
    
    /**
     * 코드 그룹과 코드 값으로 조회
     */
    Optional<ComCdDtl> findByGrpCdAndDtlCd(String grpCd, String dtlCd);
    
    /**
     * 코드 그룹별 코드 상세 목록 조회 (정렬순서 순)
     */
    @Query("SELECT c FROM ComCdDtl c WHERE c.grpCd = :grpCd AND c.useYn = 'Y' ORDER BY COALESCE(c.sortNo, 999999) ASC, c.dtlCd ASC")
    List<ComCdDtl> findByGrpCdAndUseYnOrderBySortNoAscDtlCdAsc(@Param("grpCd") String grpCd);
}
