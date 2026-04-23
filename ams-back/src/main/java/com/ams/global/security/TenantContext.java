package com.ams.global.security;

/**
 * 멀티테넌시 컨텍스트
 * ThreadLocal을 사용하여 현재 요청의 회사 ID를 저장
 */
public class TenantContext {
    
    private static final ThreadLocal<Long> currentTenant = new ThreadLocal<>();
    
    public static void setCurrentTenant(Long companyId) {
        currentTenant.set(companyId);
    }
    
    public static Long getCurrentTenant() {
        return currentTenant.get();
    }
    
    public static void clear() {
        currentTenant.remove();
    }
}

