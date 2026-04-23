package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UpdateUserRequest;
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
 * 사용자 수정 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 사용자 수정 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class UpdateUserUseCase {

    private final UserQueryPort userQueryPort;
    private final UserCommandPort userCommandPort;
    private final TenantProvider tenantProvider;
    private final PasswordEncoder passwordEncoder;

    /**
     * 사용자 수정
     *
     * @param userId 사용자 ID
     * @param request 사용자 수정 요청
     * @return 수정된 사용자 응답 DTO
     * @throws BusinessException USER_NOT_FOUND - 사용자를 찾을 수 없을 때
     * @throws BusinessException EMAIL_DUPLICATE - 이메일이 중복될 때
     * @throws BusinessException EMPLOYEE_NUMBER_DUPLICATE - 사번이 중복될 때
     * @throws BusinessException ACCESS_DENIED - 다른 회사의 사용자를 수정하려고 할 때
     */
    @Transactional
    public UserResponse execute(String userId, UpdateUserRequest request) {
        Long companyId = tenantProvider.getCompanyId();

        User user = userQueryPort.findByUserId(userId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));

        if (!user.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED);
        }

        // 이메일 중복 검사 (이메일이 변경되는 경우)
        if (request.getUserEmail() != null && !request.getUserEmail().isEmpty() && 
            !request.getUserEmail().equals(user.getUserEmail()) &&
            userQueryPort.existsByUserEmail(request.getUserEmail())) {
            throw new BusinessException(BaseResponseCode.EMAIL_DUPLICATE);
        }

        // 사번 중복 검사 (사번이 변경되는 경우)
        if (request.getEmpNo() != null && !request.getEmpNo().isEmpty() && 
            !request.getEmpNo().equals(user.getEmpNo()) &&
            userQueryPort.existsByEmpNo(request.getEmpNo())) {
            throw new BusinessException(BaseResponseCode.EMPLOYEE_NUMBER_DUPLICATE);
        }

        // 비밀번호 변경 (비밀번호가 제공된 경우에만)
        if (request.getPassword() != null && !request.getPassword().trim().isEmpty()) {
            String encodedPassword = passwordEncoder.encode(request.getPassword());
            user.changePassword(encodedPassword);
        }

        // 상태 코드 변경
        if (request.getUserStatusCd() != null) {
            String statusCd = request.getUserStatusCd().toUpperCase();
            if (statusCd.equals("ACTIVE") || statusCd.equals("INACTIVE") || statusCd.equals("RESIGNED")) {
                user.changeStatus(statusCd);
            }
        }

        // 양력/음력 처리 (null이면 기존 값 유지)
        String calendarType = request.getCalendarType();
        if (calendarType == null || calendarType.trim().isEmpty()) {
            calendarType = user.getCalendarType(); // 기존 값 유지
        }

        // 필드 업데이트 (null이거나 빈 문자열이면 기존 값 유지)
        // userNm은 필수 필드이므로 null이거나 빈 문자열이면 기존 값 유지
        String userNmToUpdate = (request.getUserNm() != null && !request.getUserNm().trim().isEmpty()) 
                ? request.getUserNm() 
                : user.getUserNm();
        user.update(
                userNmToUpdate,
                request.getUserEmail() != null ? request.getUserEmail() : user.getUserEmail(),
                request.getUserPhone() != null ? request.getUserPhone() : user.getUserPhone(),
                request.getUserHp() != null ? request.getUserHp() : user.getUserHp(),
                request.getEmpNo() != null ? request.getEmpNo() : user.getEmpNo(),
                request.getProfileImgUrl() != null ? request.getProfileImgUrl() : user.getProfileImgUrl(),
                request.getDeptId() != null ? request.getDeptId() : user.getDeptId(),
                request.getPositionId() != null ? request.getPositionId() : user.getPositionId(),
                request.getWorkTypeId() != null ? request.getWorkTypeId() : user.getWorkTypeId(),
                request.getDutyId() != null ? request.getDutyId() : user.getDutyId(),
                request.getJoinDate() != null ? request.getJoinDate() : user.getJoinDate(),
                request.getResignDate() != null ? request.getResignDate() : user.getResignDate(),
                request.getBirthDate() != null ? request.getBirthDate() : user.getBirthDate(),
                request.getPostCd() != null ? request.getPostCd() : user.getPostCd(),
                request.getAddr() != null ? request.getAddr() : user.getAddr(),
                request.getAddrDtl() != null ? request.getAddrDtl() : user.getAddrDtl(),
                request.getResignReason() != null ? request.getResignReason() : user.getResignReason(),
                request.getOtherInfo() != null ? request.getOtherInfo() : user.getOtherInfo(),
                calendarType,
                request.getUserStatusCd() != null ? request.getUserStatusCd() : user.getUserStatusCd()
        );

        User savedUser = userCommandPort.save(user);

        log.info("Updated user: {} (id: {})", savedUser.getUserId(), savedUser.getId());

        return UserResponse.from(savedUser);
    }
}
