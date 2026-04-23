-- ======================================
-- 스키마 초기화 (Flyway V1~V3 재실행용)
-- 실행 후 애플리케이션 기동 시 Flyway가 V1, V2, V3를 다시 적용함.
-- 주의: public 스키마 내 모든 객체(테이블, 시퀀스, flyway_schema_history 포함)가 삭제됩니다.
-- ======================================

-- 1. public 스키마 및 내부 모든 객체 삭제
DROP SCHEMA IF EXISTS public CASCADE;

-- 2. public 스키마 재생성
CREATE SCHEMA public;

-- 3. 기본 권한 (PostgreSQL 15+ 기본 설정 유지)
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- 4. (선택) 특정 DB 사용자로 애플리케이션 접속 시 해당 사용자에게 권한 부여
-- GRANT ALL ON SCHEMA public TO your_app_user;
