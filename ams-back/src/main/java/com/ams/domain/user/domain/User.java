package com.ams.domain.user.domain;

import com.ams.domain.user.audit.UserAuditingListener;
import com.ams.global.audit.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;

/**
 * 사용자 엔티티
 * - ID: PK (내부 식별자). 타 테이블 FK는 USER_ID(로그인ID) 참조.
 * - USER_ID: 로그인 ID (VARCHAR, 타 테이블에서 사용자 참조 시 사용).
 * Why: SAVE_USER, UPDATE_USER에 로그인ID를 저장하기 위해 BaseEntity의 saveUser, updateUser를 숨기고
 *      String 타입으로 재정의. UserAuditingListener를 통해 자동으로 userId(로그인ID) 설정.
 */
@Entity
@Table(name = "TBL_USER")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@EntityListeners({AuditingEntityListener.class, UserAuditingListener.class})
public class User extends BaseEntity {
    
    @Column(name = "SAVE_USER", updatable = false, length = 20)
    @Setter
    private String saveUser;
    
    @Column(name = "UPDATE_USER", length = 20)
    @Setter
    private String updateUser;
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Long id;
    
    @Column(name = "COMPANY_ID", nullable = false)
    private Long companyId;
    
    /** 로그인 ID (타 테이블 FK 참조용, UNIQUE) */
    @Column(name = "USER_ID", nullable = false, unique = true, length = 20)
    private String userId;
    
    @Column(name = "LOGIN_PWD", nullable = false)
    private String loginPwd;
    
    @Column(name = "USER_NM", nullable = false, length = 100)
    private String userNm;
    
    @Column(name = "USER_EMAIL", unique = true)
    private String userEmail;
    
    @Column(name = "USER_PHONE", length = 20)
    private String userPhone;
    
    @Column(name = "USER_HP", length = 20)
    private String userHp;
    
    @Column(name = "EMP_NO", unique = true, length = 50)
    private String empNo;
    
    @Column(name = "PROFILE_IMG_URL", length = 500)
    private String profileImgUrl;
    
    @Column(name = "DEPT_ID")
    private Long deptId;
    
    @Column(name = "POSITION_ID")
    private Long positionId;
    
    @Column(name = "DUTY_ID")
    private Long dutyId;
    
    @Column(name = "WORK_TYPE_ID")
    private Long workTypeId;
    
    @Column(name = "JOIN_DATE")
    private LocalDate joinDate;
    
    @Column(name = "RESIGN_DATE")
    private LocalDate resignDate;
    
    @Column(name = "BIRTH_DATE")
    private LocalDate birthDate;
    
    @Column(name = "USER_STATUS_CD", nullable = false, length = 20)
    private String userStatusCd; // "ACTIVE", "INACTIVE", "RESIGNED"
    
    @Column(name = "POST_CD", length = 10)
    private String postCd;
    
    @Column(name = "ADDR", length = 255)
    private String addr;
    
    @Column(name = "ADDR_DTL", length = 255)
    private String addrDtl;
    
    @Column(name = "RESIGN_REASON", columnDefinition = "TEXT")
    private String resignReason;
    
    @Column(name = "OTHER_INFO", columnDefinition = "TEXT")
    private String otherInfo;
    
    @Column(name = "CALENDAR_TYPE", length = 10)
    private String calendarType; // "SOLAR" or "LUNAR"
    
    /**
     * 비밀번호 변경
     */
    public void changePassword(String encodedPassword) {
        this.loginPwd = encodedPassword;
    }
    
    /**
     * 프로필 이미지 변경
     */
    public void updateProfileImage(String imageUrl) {
        this.profileImgUrl = imageUrl;
    }
    
    /**
     * 상태 변경
     */
    public void changeStatus(String statusCd) {
        if (statusCd != null && (statusCd.equals("ACTIVE") || statusCd.equals("INACTIVE") || statusCd.equals("RESIGNED"))) {
            this.userStatusCd = statusCd;
        }
    }
    
    /**
     * 부서 변경
     */
    public void changeDepartment(Long deptId) {
        this.deptId = deptId;
    }
    
    /**
     * 사용자 정보 수정
     * null이 아닌 값만 업데이트 (null이면 기존 값 유지)
     */
    public void update(
            String userNm,
            String userEmail,
            String userPhone,
            String userHp,
            String empNo,
            String profileImgUrl,
            Long deptId,
            Long positionId,
            Long workTypeId,
            Long dutyId,
            LocalDate joinDate,
            LocalDate resignDate,
            LocalDate birthDate,
            String postCd,
            String addr,
            String addrDtl,
            String resignReason,
            String otherInfo,
            String calendarType,
            String userStatusCd) {
        if (userNm != null && !userNm.trim().isEmpty()) {
            this.userNm = userNm;
        }
        if (userEmail != null) {
            this.userEmail = userEmail;
        }
        if (userPhone != null) {
            this.userPhone = userPhone;
        }
        if (userHp != null) {
            this.userHp = userHp;
        }
        if (empNo != null) {
            this.empNo = empNo;
        }
        if (profileImgUrl != null) {
            this.profileImgUrl = profileImgUrl;
        }
        if (deptId != null) {
            this.deptId = deptId;
        }
        if (positionId != null) {
            this.positionId = positionId;
        }
        if (workTypeId != null) {
            this.workTypeId = workTypeId;
        }
        if (dutyId != null) {
            this.dutyId = dutyId;
        }
        if (joinDate != null) {
            this.joinDate = joinDate;
        }
        if (resignDate != null) {
            this.resignDate = resignDate;
        }
        if (birthDate != null) {
            this.birthDate = birthDate;
        }
        if (postCd != null) {
            this.postCd = postCd;
        }
        if (addr != null) {
            this.addr = addr;
        }
        if (addrDtl != null) {
            this.addrDtl = addrDtl;
        }
        if (resignReason != null) {
            this.resignReason = resignReason;
        }
        if (otherInfo != null) {
            this.otherInfo = otherInfo;
        }
        if (calendarType != null) {
            this.calendarType = calendarType;
        }
        if (userStatusCd != null) {
            this.userStatusCd = userStatusCd;
        }
    }
}

