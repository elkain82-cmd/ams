package com.ams.domain.user.dto;

import com.ams.domain.user.domain.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * 사용자 응답 DTO
 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    
    private Long id;
    private String userId;  // 로그인 ID
    private String userNm;
    private String userEmail;
    private String userPhone;
    private String userHp;
    private String empNo;
    private String profileImgUrl;
    private Long deptId;
    private String departmentName;  // 조직명 (추후 JOIN으로 채움)
    private Long positionId;
    private String positionName;     // 직위명 (추후 JOIN으로 채움)
    private Long workTypeId;
    private String workTypeName;     // 근무형태명 (추후 JOIN으로 채움)
    private Long dutyId;
    private String dutyName;          // 직무명 (추후 JOIN으로 채움)
    private LocalDate joinDate;
    private LocalDate resignDate;
    private LocalDate birthDate;
    private String postCd;
    private String addr;
    private String addrDtl;
    private String resignReason;
    private String otherInfo;
    private String calendarType;     // "SOLAR" or "LUNAR"
    private String userStatusCd;
    private String statusName;       // 상태명 (ACTIVE -> 정상, INACTIVE -> 일시정지, RESIGNED -> 퇴사)
    private Boolean isManager;       // 조직장 여부
    
    /**
     * Entity를 DTO로 변환
     */
    public static UserResponse from(User user) {
        return from(user, false);
    }
    
    /**
     * Entity를 DTO로 변환 (조직장 여부 포함, 부서명 등 보조 정보 없음)
     */
    public static UserResponse from(User user, boolean isManager) {
        return from(user, isManager, null);
    }

    /**
     * Entity를 DTO로 변환 (조직장 여부, 부서명 포함. 임직원 목록 등에서 소속 표시용)
     */
    public static UserResponse from(User user, boolean isManager, String departmentName) {
        return from(user, isManager, departmentName, null);
    }

    /**
     * Entity를 DTO로 변환 (조직장 여부, 부서명, 직위명 포함)
     */
    public static UserResponse from(User user, boolean isManager, String departmentName, String positionName) {
        String statusName = switch (user.getUserStatusCd()) {
            case "ACTIVE" -> "정상";
            case "INACTIVE" -> "일시정지";
            case "RESIGNED" -> "퇴사";
            default -> user.getUserStatusCd();
        };
        
        return UserResponse.builder()
            .id(user.getId())
            .userId(user.getUserId())
            .userNm(user.getUserNm())
            .userEmail(user.getUserEmail())
            .userPhone(user.getUserPhone())
            .userHp(user.getUserHp())
            .empNo(user.getEmpNo())
            .profileImgUrl(user.getProfileImgUrl())
            .deptId(user.getDeptId())
            .departmentName(departmentName)
            .positionId(user.getPositionId())
            .positionName(positionName)
            .workTypeId(user.getWorkTypeId())
            .dutyId(user.getDutyId())
            .joinDate(user.getJoinDate())
            .resignDate(user.getResignDate())
            .birthDate(user.getBirthDate())
            .postCd(user.getPostCd())
            .addr(user.getAddr())
            .addrDtl(user.getAddrDtl())
            .resignReason(user.getResignReason())
            .otherInfo(user.getOtherInfo())
            .calendarType(user.getCalendarType())
            .userStatusCd(user.getUserStatusCd())
            .statusName(statusName)
            .isManager(isManager)
            .build();
    }
}

