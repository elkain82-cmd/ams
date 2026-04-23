package com.ams.infrastructure.persistence.department;

import com.ams.domain.department.domain.Department;
import com.ams.domain.department.port.DepartmentCommandPort;
import com.ams.domain.department.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/**
 * Department 변경 어댑터
 * 
 * Why: 신규 생성/삭제/벌크 업데이트 등 명시적 저장이 필요한 작업을 담당.
 * 기존 엔티티 수정은 JPA dirty checking에 의존하므로 이 어댑터를 거치지 않음.
 */
@Component
@RequiredArgsConstructor
public class DepartmentCommandAdapter implements DepartmentCommandPort {

    private final DepartmentRepository departmentRepository;

    @Override
    public Department save(Department department) {
        return departmentRepository.save(department);
    }

    @Override
    public void delete(Department department) {
        departmentRepository.delete(department);
    }

    @Override
    public void updateDescendantsPath(Long companyId, String oldPath, String newPath, int depthDiff, Long excludeId) {
        departmentRepository.updateDescendantsPath(companyId, oldPath, newPath, depthDiff, excludeId);
    }
}
