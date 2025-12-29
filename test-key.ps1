$body = @{
    contents = @(
        @{
            parts = @(
                @{
                    text = "Say hello"
                }
            )
        }
    )
} | ConvertTo-Json -Depth 10 -Compress

try {
    $apiKey = $env:GOOGLE_GEMINI_API_KEY
if (-not $apiKey) {
    Write-Host "ERROR: GOOGLE_GEMINI_API_KEY environment variable not set"
    exit 1
}
$response = Invoke-RestMethod -Uri "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=$apiKey" -Method POST -ContentType "application/json" -Body $body
    Write-Host "SUCCESS! API Key is working!"
    Write-Host ($response | ConvertTo-Json -Depth 10)
} catch {
    Write-Host "ERROR: $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) {
        Write-Host $_.ErrorDetails.Message
    }
}
