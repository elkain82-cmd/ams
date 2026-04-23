package com.ams.global.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * 스케줄링 설정
 * 배치 작업 스케줄링을 활성화
 */
@Configuration
@EnableScheduling
public class SchedulingConfig {
    // 스케줄링 관련 추가 설정이 필요하면 여기에 추가
}
