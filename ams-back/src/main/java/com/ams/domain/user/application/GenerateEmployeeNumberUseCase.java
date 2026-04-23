package com.ams.domain.user.application;

import com.ams.domain.user.port.UserQueryPort;
import com.ams.global.security.tenant.TenantProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class GenerateEmployeeNumberUseCase {

    private final UserQueryPort userQueryPort;
    private final TenantProvider tenantProvider;

    @Transactional(readOnly = true)
    public String execute(LocalDate joinDate) {
        Long companyId = tenantProvider.getCompanyId();
        String joinYear = String.valueOf(joinDate.getYear());
        String latestEmpNo = userQueryPort.findLatestEmpNoByCompanyIdAndJoinYear(companyId, joinYear);

        int nextSequence = 1;
        if (latestEmpNo != null && latestEmpNo.length() == 8) {
            String sequencePart = latestEmpNo.substring(5);
            if (sequencePart.matches("\\d{3}")) {
                nextSequence = Integer.parseInt(sequencePart) + 1;
            }
        }

        return String.format("%sA%03d", joinYear, nextSequence);
    }
}
