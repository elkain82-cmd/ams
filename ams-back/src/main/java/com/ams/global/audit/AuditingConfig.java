package com.ams.global.audit;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.auditing.DateTimeProvider;

/**
 * JPA Auditing 설정.
 * Why: save_date/update_date를 Asia/Seoul 기준으로 저장하기 위한 DateTimeProvider 빈 등록.
 */
@Configuration
public class AuditingConfig {

    @Bean
    public DateTimeProvider auditingDateTimeProvider() {
        return new AuditingDateTimeProvider();
    }
}
