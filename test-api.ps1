$response = Invoke-WebRequest -Uri 'http://localhost:3000/api/analyze' -Method POST -ContentType 'application/json' -InFile 'C:\Users\LENOVO\orchids-projects\orchids-messageiq-ai-app\test-body.json'
Write-Host $response.Content
