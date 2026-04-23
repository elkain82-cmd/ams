package com.ams.domain.user.port;

import com.ams.domain.user.domain.User;

/**
 * User 변경 포트 인터페이스
 * 
 * Why: 조회와 변경을 분리하여 단일 책임 원칙(SRP)을 준수.
 * 신규 생성/삭제/명시적 업데이트 등 저장이 필요한 작업만 이 포트를 통해 수행.
 */
public interface UserCommandPort {
    
    /**
     * 사용자 저장 (신규 생성 또는 명시적 업데이트)
     */
    User save(User user);
    
    /**
     * 사용자 삭제
     */
    void delete(User user);
}
