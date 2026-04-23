package com.ams.domain.user.repository;

import com.ams.domain.user.domain.UserDevice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserDeviceRepository extends JpaRepository<UserDevice, Long> {
    
    /**
     * 사용자별 디바이스 목록 조회
     */
    List<UserDevice> findByUserIdOrderByLastActiveAtDesc(String userId);
    
    /**
     * 사용자별 특정 디바이스 조회
     */
    Optional<UserDevice> findByUserIdAndDeviceId(String userId, String deviceId);
    
    /**
     * 사용자별 활성 디바이스 조회 (최근 활동 기준)
     */
    @Query("SELECT ud FROM UserDevice ud WHERE ud.userId = :userId " +
           "AND ud.lastActiveAt >= :sinceDate " +
           "ORDER BY ud.lastActiveAt DESC")
    List<UserDevice> findActiveDevicesByUserId(
        @Param("userId") String userId,
        @Param("sinceDate") LocalDateTime sinceDate
    );
    
    /**
     * FCM 토큰으로 조회
     */
    List<UserDevice> findByFcmToken(String fcmToken);
    
    /**
     * APNS 토큰으로 조회
     */
    List<UserDevice> findByApnsToken(String apnsToken);
}
