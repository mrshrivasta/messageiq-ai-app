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
    $response = Invoke-RestMethod -Uri "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDoFO4Iygtr9DJLZZwSN6-Ta1MozRpUstc" -Method POST -ContentType "application/json" -Body $body
    Write-Host "SUCCESS! API Key is working!"
    Write-Host ($response | ConvertTo-Json -Depth 10)
} catch {
    Write-Host "ERROR: $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) {
        Write-Host $_.ErrorDetails.Message
    }
}
