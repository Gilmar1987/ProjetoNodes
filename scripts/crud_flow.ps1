$ErrorActionPreference = "Stop"
$base = "http://localhost:3000/usuarios"
$ts = Get-Date -Format yyyyMMddHHmmss
$email = "brenda+" + $ts + "@email.com"
$body = @{ name = "Brenda"; age = 25; email = $email } | ConvertTo-Json
$created = Invoke-RestMethod -Method Post -Uri $base -ContentType "application/json" -Body $body
Write-Host "POST:"; $created | ConvertTo-Json
$id = $created.id
$list = Invoke-RestMethod -Uri $base
Write-Host "GET:"; $list | ConvertTo-Json
$one = Invoke-RestMethod -Uri ($base + "/" + $id)
Write-Host "GET_ID:"; $one | ConvertTo-Json
$updBody = @{ name = "Brenda QA" } | ConvertTo-Json
$updated = Invoke-RestMethod -Method Put -Uri ($base + "/" + $id) -ContentType "application/json" -Body $updBody
Write-Host "PUT:"; $updated | ConvertTo-Json
Invoke-RestMethod -Method Delete -Uri ($base + "/" + $id) | Out-Null
Write-Host "DELETE: OK"
try {
  Invoke-RestMethod -Uri ($base + "/" + $id) | Out-Null
  Write-Host "VERIFY: FAIL"
  exit 1
} catch {
  Write-Host "VERIFY: 404"
}
exit 0
