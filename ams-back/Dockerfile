# 1단계: 빌드 환경 (Gradle 사용)
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app

# gradlew와 설정 파일들 복사
COPY gradlew .
COPY gradle gradle
COPY build.gradle .
COPY settings.gradle .
COPY src src

# 권한 부여 및 빌드 (테스트 제외)
RUN chmod +x ./gradlew
RUN ./gradlew build -x test

# 2단계: 실행 환경
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# 빌드된 jar 파일만 복사 (이름은 프로젝트에 맞게 자동 매칭)
COPY --from=build /app/build/libs/*-SNAPSHOT.jar app.jar

# 서버 실행
ENTRYPOINT ["java", "-jar", "app.jar"]