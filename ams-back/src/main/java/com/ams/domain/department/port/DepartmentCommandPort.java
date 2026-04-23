package com.ams.domain.department.port;

import com.ams.domain.department.domain.Department;

/**
 * Department 변경 포트 인터페이스
 * 
 * Why: 조회와 변경을 분리하여 단일 책임 원칙(SRP)을 준수.
 * 신규 생성/삭제/벌크 업데이트 등 명시적 저장이 필요한 작업만 이 포트를 통해 수행.
 * 기존 엔티티 수정은 JPA dirty checking에 의존하여 동작 동일성을 보장함.
 */
public interface DepartmentCommandPort {
    
    /**
     * 부서 저장 (신규 생성 또는 명시적 업데이트)
     */
    Department save(Department department);
    
    /**
     * 부서 삭제
     */
    void delete(Department department);
    
    /**
     * 하위 조직의 경로 및 깊이 벌크 업데이트
     * 
     * Why: 부서 이동 시 하위 조직들의 path/depth를 일괄 갱신해야 트리 구조 일관성 유지
     */
    void updateDescendantsPath(Long companyId, String oldPath, String newPath, int depthDiff, Long excludeId);
}
