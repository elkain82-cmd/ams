package com.ams.domain.user.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * 사용자 디바이스 엔티티 (Mobile Push 알림용)
 */
@Entity
@Table(name = "TBL_USER_DEVICE", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"USER_ID", "DEVICE_ID"})
})
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class UserDevice {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "USER_DEV_ID")
    private Long userDevId;
    
    @Column(name = "USER_ID", nullable = false, length = 20)
    private String userId;
    
    @Column(name = "DEVICE_TYPE_CD", nullable = false, length = 20)
    private String deviceTypeCd; // IOS, ANDROID
    
    @Column(name = "DEVICE_ID", nullable = false, length = 255)
    private String deviceId;
    
    @Column(name = "FCM_TOKEN", length = 500)
    private String fcmToken;
    
    @Column(name = "APNS_TOKEN", length = 500)
    private String apnsToken;
    
    @Column(name = "APP_VERSION", length = 20)
    private String appVersion;
    
    @Column(name = "OS_VERSION", length = 20)
    private String osVersion;
    
    @Column(name = "LAST_ACTIVE_AT")
    private LocalDateTime lastActiveAt;
    
    @Column(name = "SAVE_DATE", nullable = false)
    @Builder.Default
    private LocalDateTime saveDate = LocalDateTime.now();
    
    @Column(name = "UPDATE_DATE")
    private LocalDateTime updateDate;
    
    /**
     * 디바이스 정보 업데이트
     */
    public void update(String fcmToken, String apnsToken, String appVersion, String osVersion) {
        if (fcmToken != null) {
            this.fcmToken = fcmToken;
        }
        if (apnsToken != null) {
            this.apnsToken = apnsToken;
        }
        if (appVersion != null) {
            this.appVersion = appVersion;
        }
        if (osVersion != null) {
            this.osVersion = osVersion;
        }
        this.lastActiveAt = LocalDateTime.now();
        this.updateDate = LocalDateTime.now();
    }
    
    /**
     * 마지막 활성 시간 업데이트
     */
    public void updateLastActiveAt() {
        this.lastActiveAt = LocalDateTime.now();
    }
}
