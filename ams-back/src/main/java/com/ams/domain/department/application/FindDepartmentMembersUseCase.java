package com.ams.domain.department.application;

import com.ams.domain.department.port.DepartmentQueryPort;
import com.ams.domain.position.domain.Position;
import com.ams.domain.position.repository.PositionRepository;
import com.ams.domain.user.domain.User;
import com.ams.domain.user.dto.UserResponse;
import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 부서 구성원 목록 조회 유스케이스
 * 
 * Why: GET /api/departments/{departmentId}/members 엔드포인트의 책임은 Department 도메인에 속함.
 * 부서가 자신의 구성원을 알려주는 행위이므로 Department 모듈에 위치한다.
 * UserService에서는 이 UseCase를 위임 호출한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FindDepartmentMembersUseCase {

    private final UserQueryPort userQueryPort;
    private final DepartmentQueryPort departmentQueryPort;
    private final PositionRepository positionRepository;
    private final TenantProvider tenantProvider;

    /**
     * 부서 구성원 목록 조회
     * 
     * @param departmentId 부서 ID
     * @param keyword 검색어 (선택)
     * @return 구성원 목록 (조직장 여부 포함)
     */
    @Transactional(readOnly = true)
    public List<UserResponse> execute(Long departmentId, String keyword) {
        Long companyId = tenantProvider.getCompanyId();

        List<User> users;
        if (StringUtils.hasText(keyword)) {
            users = userQueryPort.findByCompanyIdAndDeptIdAndKeyword(companyId, departmentId, keyword.trim());
        } else {
            users = userQueryPort.findByCompanyIdAndDeptId(companyId, departmentId);
        }

        // Why: 조직장 여부를 함께 반환하여 UI에서 표시할 수 있도록 함
        String managerId = departmentQueryPort.findById(departmentId)
                .map(dept -> dept.getManagerId())
                .orElse(null);

        // 직위 정보 조회 (positionId -> positionName 맵핑)
        List<Position> positions = positionRepository.findByCompanyIdOrderByPosLvlAscPosNmAsc(companyId);
        Map<Long, String> positionMap = positions.stream()
                .collect(Collectors.toMap(Position::getPosId, Position::getPosNm));

        log.info("Retrieved {} members for department {} (managerId: {})", users.size(), departmentId, managerId);

        return users.stream()
                .map(user -> {
                    String positionName = user.getPositionId() != null 
                            ? positionMap.get(user.getPositionId()) 
                            : null;
                    return UserResponse.from(user, user.getUserId().equals(managerId), null, positionName);
                })
                .toList();
    }
}
