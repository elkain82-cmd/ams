package com.ams.global.audit;

import org.springframework.data.auditing.DateTimeProvider;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.TemporalAccessor;
import java.util.Optional;

/**
 * JPA Auditing용 날짜/시간 제공자.
 * Why: save_date, update_date를 한국 시간(Asia/Seoul)으로 저장.
 * PostgreSQL 서버 timezone이 Asia/Seoul로 설정되어 있어 LocalDateTime이 한국 시간으로 해석됨.
 */
public class AuditingDateTimeProvider implements DateTimeProvider {

    private static final ZoneId ZONE_SEOUL = ZoneId.of("Asia/Seoul");

    @Override
    public Optional<TemporalAccessor> getNow() {
        return Optional.of(LocalDateTime.now(ZONE_SEOUL));
    }
}
