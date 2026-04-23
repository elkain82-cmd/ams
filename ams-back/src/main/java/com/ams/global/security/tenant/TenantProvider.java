package com.ams.global.security.tenant;

/**
 * 테넌트(회사) 정보 제공 포트 인터페이스
 * 
 * Why: application 레이어가 TenantContext(ThreadLocal 기반 인프라)에 직접 의존하지 않도록
 * 추상화 계층을 제공한다. (의존성 역전 원칙)
 */
public interface TenantProvider {
    
    /**
     * 현재 요청의 회사 ID를 반환한다.
     * 
     * @return 회사 ID
     * @throws com.ams.global.exception.BusinessException 테넌트 정보가 없거나 유효하지 않은 경우
     */
    Long getCompanyId();
}
