package com.ams.global.audit;

import jakarta.persistence.Column;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.MappedSuperclass;
import lombok.Getter;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * 감사(Audit) 기능을 제공하는 기본 엔티티
 * 모든 엔티티는 이 클래스를 상속하여 생성/수정 정보를 자동으로 관리합니다.
 */
@Getter
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public abstract class BaseEntity {
    
    @CreatedDate
    @Column(name = "SAVE_DATE", nullable = false, updatable = false)
    private LocalDateTime saveDate;
    
    @CreatedBy
    @Column(name = "SAVE_USER", updatable = false, length = 20)
    private String saveUser;
    
    @LastModifiedDate
    @Column(name = "UPDATE_DATE")
    private LocalDateTime updateDate;
    
    @LastModifiedBy
    @Column(name = "UPDATE_USER", length = 20)
    private String updateUser;
}

