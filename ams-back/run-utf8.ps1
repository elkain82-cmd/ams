# 한글 로그가 깨지지 않도록 UTF-8로 콘솔 설정 후 bootRun 실행
# 사용: .\run-utf8.ps1
$OutputEncoding = [Console]::OutputEncoding = [Console]::InputEncoding = [System.Text.Encoding]::UTF8
chcp 65001 | Out-Null
& .\gradlew bootRun --no-daemon
