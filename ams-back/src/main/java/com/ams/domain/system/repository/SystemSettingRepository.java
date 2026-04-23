package com.ams.domain.system.repository;

import com.ams.domain.system.domain.SystemSetting;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SystemSettingRepository extends JpaRepository<SystemSetting, Long> {
    
    /**
     * 설정 키로 조회
     */
    Optional<SystemSetting> findBySettingKey(String settingKey);
    
    /**
     * 설정 키 존재 여부 확인
     */
    boolean existsBySettingKey(String settingKey);
}
