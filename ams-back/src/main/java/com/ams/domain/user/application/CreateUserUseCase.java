package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.CreateUserRequest;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserCommandPort;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 사용자 생성 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 사용자 생성 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CreateUserUseCase {

    private final UserQueryPort userQueryPort;
    private final UserCommandPort userCommandPort;
    private final TenantProvider tenantProvider;
    private final PasswordEncoder passwordEncoder;

    /**
     * 사용자 생성
     *
     * @param request 사용자 생성 요청
     * @return 생성된 사용자 응답 DTO
     * @throws BusinessException USER_ID_DUPLICATE - 사용자 ID가 중복될 때
     * @throws BusinessException EMAIL_DUPLICATE - 이메일이 중복될 때
     * @throws BusinessException EMPLOYEE_NUMBER_DUPLICATE - 사번이 중복될 때
     */
    @Transactional
    public UserResponse execute(CreateUserRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        // 로그인 ID 중복 검사
        if (userQueryPort.existsByUserId(request.getLoginId())) {
            throw new BusinessException(BaseResponseCode.USER_ID_DUPLICATE);
        }

        // 이메일 중복 검사 (이메일이 있는 경우)
        if (request.getUserEmail() != null && !request.getUserEmail().isEmpty() && 
            userQueryPort.existsByUserEmail(request.getUserEmail())) {
            throw new BusinessException(BaseResponseCode.EMAIL_DUPLICATE);
        }

        // 사번 중복 검사 (사번이 있는 경우)
        if (request.getEmpNo() != null && !request.getEmpNo().isEmpty() && 
            userQueryPort.existsByEmpNo(request.getEmpNo())) {
            throw new BusinessException(BaseResponseCode.EMPLOYEE_NUMBER_DUPLICATE);
        }
        
        // 비밀번호 처리: 비밀번호가 없거나 빈 문자열이면 기본 비밀번호 사용
        String password = request.getPassword();
        if (password == null || password.trim().isEmpty()) {
            password = "gksdud01!";
        }
        
        // 비밀번호 암호화
        String encodedPassword = passwordEncoder.encode(password);
        
        // 상태 코드 기본값 설정
        String userStatusCd = request.getUserStatusCd();
        if (userStatusCd == null || userStatusCd.trim().isEmpty()) {
            userStatusCd = "ACTIVE";
        } else {
            userStatusCd = userStatusCd.toUpperCase();
            if (!userStatusCd.equals("ACTIVE") && !userStatusCd.equals("INACTIVE") && !userStatusCd.equals("RESIGNED")) {
                userStatusCd = "ACTIVE";
            }
        }

        // 양력/음력 기본값 설정
        String calendarType = request.getCalendarType();
        if (calendarType == null || calendarType.trim().isEmpty()) {
            calendarType = "SOLAR";
        }
        
        // 사용자 엔티티 생성
        User user = User.builder()
                .companyId(companyId)
                .userId(request.getLoginId())
                .loginPwd(encodedPassword)
                .userNm(request.getUserNm())
                .userEmail(request.getUserEmail())
                .userPhone(request.getUserPhone())
                .userHp(request.getUserHp())
                .empNo(request.getEmpNo())
                .profileImgUrl(request.getProfileImgUrl())
                .deptId(request.getDeptId())
                .positionId(request.getPositionId())
                .workTypeId(request.getWorkTypeId())
                .dutyId(request.getDutyId())
                .joinDate(request.getJoinDate())
                .birthDate(request.getBirthDate())
                .postCd(request.getPostCd())
                .addr(request.getAddr())
                .addrDtl(request.getAddrDtl())
                .resignReason(request.getResignReason())
                .otherInfo(request.getOtherInfo())
                .calendarType(calendarType)
                .userStatusCd(userStatusCd)
                .build();

        User savedUser = userCommandPort.save(user);

        log.info("Created user: {} (id: {})", savedUser.getUserId(), savedUser.getId());


        return UserResponse.from(savedUser);
    }
}
