package com.ams.domain.system.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * 시스템 설정 엔티티
 */
@Entity
@Table(name = "TBL_SYSTEM_SETTING")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class SystemSetting {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "SYS_SET_ID")
    private Long sysSetId;
    
    @Column(name = "SETTING_KEY", nullable = false, unique = true, length = 100)
    private String settingKey;
    
    @Column(name = "SETTING_VALUE", columnDefinition = "TEXT")
    private String settingValue;
    
    @Column(name = "SYS_SET_DESC", columnDefinition = "TEXT")
    private String sysSetDesc;
    
    @Column(name = "UPDATE_DATE")
    private LocalDateTime updateDate;
    
    @Column(name = "UPDATE_USER", length = 20)
    private String updateUser;
    
    /**
     * 설정 값 업데이트
     */
    public void update(String settingValue, String updateUser) {
        if (settingValue != null) {
            this.settingValue = settingValue;
        }
        this.updateUser = updateUser;
        this.updateDate = LocalDateTime.now();
    }
}
