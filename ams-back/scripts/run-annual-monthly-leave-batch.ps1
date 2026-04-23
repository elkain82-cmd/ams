# 연차(2025 회계년도) + 월차(2025년 1~12월, 1년 미만 입사자) 배치 실행
# 사용: 백엔드 기동 후 .\scripts\run-annual-monthly-leave-batch.ps1
# 월차 생성 조건: HR 설정에서 "1년차 휴가 자동 생성"(LEAVE_EXTRA_YEAR_USE_YN) = Y 여야 함 (시드 기본값 N)

$baseUrl = "http://localhost:8010"
$companyId = 1

# 1) 로그인
$loginBody = '{"userId":"hyp6511","password":"password123"}'
try {
    $loginResp = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
} catch {
    Write-Error "로그인 실패. 백엔드가 기동 중인지 확인하세요: $baseUrl"
    exit 1
}
$token = $loginResp.data.accessToken
$headers = @{ "Authorization" = "Bearer $token" }

# 2) 연차 배치 (2025년 기준, forceBaseDate로 회계일 무시하고 전 직원 2025 연차 생성)
Write-Output "연차 배치 실행 (2025 회계년도)..."
$annualResp = Invoke-RestMethod -Uri "$baseUrl/api/admin/batch/annual-leave/execute?date=2025-01-01&forceBaseDate=true&companyId=$companyId" -Method Post -Headers $headers
Write-Output "연차: $($annualResp.message)"

# 3) 월차 배치 (2025년 1~12월, 1년 미만 입사자 월차 생성)
Write-Output "월차 배치 실행 (2025년 1~12월)..."
$monthlyResp = Invoke-RestMethod -Uri "$baseUrl/api/admin/batch/monthly-leave/execute?year=2025&companyId=$companyId" -Method Post -Headers $headers
Write-Output "월차: $($monthlyResp.message)"

Write-Output "완료."
