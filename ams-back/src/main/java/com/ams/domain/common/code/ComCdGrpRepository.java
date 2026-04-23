package com.ams.domain.common.code;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 공통코드 그룹 Repository
 */
@Repository
public interface ComCdGrpRepository extends JpaRepository<ComCdGrp, String> {
    
    /**
     * 사용 중인 코드 그룹 목록 조회
     */
    List<ComCdGrp> findByUseYnOrderByGrpCdAsc(String useYn);
    
    /**
     * 코드 그룹 코드로 조회
     */
    Optional<ComCdGrp> findByGrpCd(String grpCd);
}
