package com.ams.domain.user.domain;

import jakarta.persistence.*;
import lombok.*;

import java.io.Serializable;

/**
 * 사용자-역할 매핑 엔티티
 */
@Entity
@Table(name = "TBL_USER_ROLE")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@IdClass(UserRole.UserRoleId.class)
public class UserRole {
    
    @Id
    @Column(name = "USER_ID", length = 20)
    private String userId;
    
    @Id
    @Column(name = "ROLE_ID")
    private Long roleId;
    
    /**
     * 복합 키 클래스
     */
    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @EqualsAndHashCode
    public static class UserRoleId implements Serializable {
        private String userId;
        private Long roleId;
    }
}

