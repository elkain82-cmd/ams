package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 사용자 부서 변경 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 사용자 부서 변경 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ChangeUserDepartmentUseCase {

    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    /**
     * 사용자 부서 변경
     *
     * @param userId 변경할 사용자 ID
     * @param newDepartmentId 새 부서 ID
     * @return 변경된 사용자 응답 DTO
     * @throws BusinessException USER_NOT_FOUND - 사용자가 존재하지 않을 때
     * @throws BusinessException ACCESS_DENIED - 다른 회사 사용자에 접근할 때
     */
    @Transactional
    public UserResponse execute(String userId, Long newDepartmentId) {
        Long companyId = tenantProvider.getCompanyId();

        User user = userQueryPort.findByUserId(userId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));

        // Why: 멀티테넌시 환경에서 타 회사 데이터 접근 방지
        if (!user.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED, "User does not belong to current company");
        }

        Long oldDeptId = user.getDeptId();
        user.changeDepartment(newDepartmentId);

        log.info("User {} moved from department {} to department {}", userId, oldDeptId, newDepartmentId);

        return UserResponse.from(user);
    }
}
