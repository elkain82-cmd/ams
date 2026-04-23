package com.ams.global.security.tenant;

import com.ams.global.exception.BaseResponseCode;
import com.ams.global.exception.BusinessException;
import com.ams.global.security.TenantContext;
import org.springframework.stereotype.Component;

/**
 * TenantContext 기반 TenantProvider 구현체
 * 
 * Why: TenantContext(ThreadLocal 인프라)를 감싸서 application 레이어가
 * 인프라 구현에 직접 의존하지 않도록 한다.
 * TenantContext import는 이 어댑터에서만 허용된다.
 */
@Component
public class TenantContextTenantProvider implements TenantProvider {

    @Override
    public Long getCompanyId() {
        Long companyId = TenantContext.getCurrentTenant();
        if (companyId == null) {
            throw new BusinessException(BaseResponseCode.INVALID_TOKEN, "Company ID is not set in tenant context");
        }
        return companyId;
    }
}
