package com.ams.domain.position.repository;

import com.ams.domain.position.domain.Position;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * 직위 Repository
 */
@Repository
public interface PositionRepository extends JpaRepository<Position, Long> {
    
    /**
     * 회사별 직위 목록 조회 (레벨, 이름 순 정렬)
     */
    @Query("SELECT p FROM Position p WHERE p.companyId = :companyId ORDER BY p.posLvl ASC, p.posNm ASC")
    List<Position> findByCompanyIdOrderByPosLvlAscPosNmAsc(@Param("companyId") Long companyId);
    
    /**
     * 회사별 특정 레벨의 직위 목록 조회
     */
    @Query("SELECT p FROM Position p WHERE p.companyId = :companyId AND p.posLvl = :level ORDER BY p.posNm ASC")
    List<Position> findByCompanyIdAndPosLvlOrderByPosNmAsc(@Param("companyId") Long companyId, @Param("level") Integer level);
    
    /**
     * 회사별 직위명 중복 체크 (같은 레벨 내)
     */
    @Query("SELECT COUNT(p) > 0 FROM Position p WHERE p.companyId = :companyId AND p.posLvl = :level AND p.posNm = :posNm")
    boolean existsByCompanyIdAndPosLvlAndPosNm(@Param("companyId") Long companyId, @Param("level") Integer level, @Param("posNm") String posNm);
    
    /**
     * 회사별 직위명 중복 체크 (수정 시 자기 제외)
     */
    @Query("SELECT COUNT(p) > 0 FROM Position p WHERE p.companyId = :companyId AND p.posLvl = :level AND p.posNm = :posNm AND p.posId != :posId")
    boolean existsByCompanyIdAndPosLvlAndPosNmAndPosIdNot(@Param("companyId") Long companyId, @Param("level") Integer level, @Param("posNm") String posNm, @Param("posId") Long posId);
    
    /**
     * 회사별 최대 레벨 조회
     */
    @Query("SELECT COALESCE(MAX(p.posLvl), 0) FROM Position p WHERE p.companyId = :companyId")
    Integer findMaxPosLvlByCompanyId(@Param("companyId") Long companyId);
    
    /**
     * 회사 + ID로 조회
     */
    @Query("SELECT p FROM Position p WHERE p.posId = :posId AND p.companyId = :companyId")
    Optional<Position> findByPosIdAndCompanyId(@Param("posId") Long posId, @Param("companyId") Long companyId);
    
    /**
     * 회사별 레벨 목록 조회 (중복 제거)
     */
    @Query("SELECT DISTINCT p.posLvl FROM Position p WHERE p.companyId = :companyId ORDER BY p.posLvl")
    List<Integer> findDistinctPosLvlsByCompanyId(@Param("companyId") Long companyId);
}

