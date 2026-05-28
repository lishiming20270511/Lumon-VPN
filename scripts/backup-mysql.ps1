param(
  [string]$Container = "lumena-vpn-platform-mysql-1",
  [string]$Database = "lumena_vpn"
)

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$target = "backups/mysql_$timestamp.sql"

New-Item -ItemType Directory -Force -Path "backups" | Out-Null
docker exec $Container mysqldump -uroot -proot_password $Database > $target
Write-Output "Backup written to $target"
