package com.ams.domain.user.application;

import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * 사용자 상세 조회 유스케이스
 * 
 * Why: 단일 책임 원칙(SRP)에 따라 사용자 상세 조회 로직을 독립된 유스케이스로 분리.
 * 트랜잭션 경계는 이 유스케이스에서 관리한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindUserUseCase {

    private final UserQueryPort userQueryPort;
    private final DepartmentQueryPort departmentQueryPort;
    private final TenantProvider tenantProvider;

    /**
     * 사용자 상세 조회
     *
     * @param userId 조회할 사용자 ID
     * @return 사용자 응답 DTO
     * @throws BusinessException USER_NOT_FOUND - 사용자가 존재하지 않을 때
     * @throws BusinessException ACCESS_DENIED - 다른 회사 사용자에 접근할 때
     */
    @Transactional(readOnly = true)
    public UserResponse execute(String userId) {
        Long companyId = tenantProvider.getCompanyId();

        User user = userQueryPort.findByUserId(userId)
                .orElseThrow(() -> new BusinessException(BaseResponseCode.USER_NOT_FOUND));

        // Why: 멀티테넌시 환경에서 타 회사 데이터 접근 방지
        if (!user.getCompanyId().equals(companyId)) {
            throw new BusinessException(BaseResponseCode.ACCESS_DENIED, "User does not belong to current company");
        }

        // 조직장 여부 확인
        boolean isManager = false;
        if (user.getDeptId() != null) {
            String managerId = departmentQueryPort.findById(user.getDeptId())
                    .map(dept -> dept.getManagerId())
                    .orElse(null);
            isManager = managerId != null && managerId.equals(user.getUserId());
            log.info("User {} - deptId: {}, managerId: {}, isManager: {}", 
                    user.getUserId(), user.getDeptId(), managerId, isManager);
        } else {
            log.info("User {} - deptId is null, isManager: false", user.getUserId());
        }

        return UserResponse.from(user, isManager);
    }
}
