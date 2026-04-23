package com.ams.global.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 메일 서버 설정 프로퍼티
 */

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "mail")
public class MailProperties {
    private String host;
    private Integer port;
    private String protocol;
    private String username;
    private String password;
    private String defaultFrom;
    private Map<String, String> properties = new LinkedHashMap<>();
    private Receive receive = new Receive();
    private Provisioning provisioning = new Provisioning();

    @Getter
    @Setter
    public static class Receive {
        private String host;
        private Integer port;
        private String protocol;
        private String inboxFolder = "INBOX";
        private boolean sslEnable = true;
        private boolean auth = true;
    }

    @Getter
    @Setter
    public static class Provisioning {
        private String domain;
        private String defaultPassword;
    }
}



