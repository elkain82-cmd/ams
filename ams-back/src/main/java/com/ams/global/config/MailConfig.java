package com.ams.global.config;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;

import java.util.Properties;

/**
 * Spring Mail 구성
 */
@Slf4j
@Configuration
@RequiredArgsConstructor
public class MailConfig {

    private final MailProperties mailProperties;

    @Bean
    public JavaMailSender javaMailSender() {
        JavaMailSenderImpl mailSender = new JavaMailSenderImpl();
        mailSender.setHost(mailProperties.getHost());
        mailSender.setPort(mailProperties.getPort());
        mailSender.setProtocol(mailProperties.getProtocol());
        mailSender.setUsername(mailProperties.getUsername());
        mailSender.setPassword(mailProperties.getPassword());

        Properties props = mailSender.getJavaMailProperties();
        props.putAll(mailProperties.getProperties());
        
        // 메일 서버 설정 로그
        log.info("Mail server configuration - Host: {}, Port: {}, Protocol: {}, Username: {}", 
            mailProperties.getHost(), mailProperties.getPort(), mailProperties.getProtocol(), mailProperties.getUsername());
        log.info("Mail properties: {}", mailProperties.getProperties());
        
        return mailSender;
    }
}



