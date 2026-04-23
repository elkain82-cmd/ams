# 8010 포트 사용 중인 프로세스 찾아 종료 (한 번에 실행)
$port = 8010
$found = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($found) {
    $found | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
    Write-Host "Port $port process(es) stopped."
} else {
    Write-Host "No process found on port $port."
}
