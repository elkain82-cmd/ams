package com.ams.domain.auth.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * 리프레시 토큰 엔티티
 */
@Entity
@Table(name = "TBL_REFRESH_TOKEN")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class RefreshToken {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "RFT_ID")
    private Long rftId;
    
    @Column(name = "USER_ID", nullable = false, length = 20)
    private String userId;
    
    @Column(name = "TOKEN", nullable = false, unique = true, length = 500)
    private String token;
    
    @Column(name = "EXPIRES_AT", nullable = false)
    private LocalDateTime expiresAt;
    
    @Column(name = "SAVE_DATE", nullable = false)
    private LocalDateTime saveDate;
    
    /**
     * 토큰 만료 여부 확인
     */
    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiresAt);
    }
}

