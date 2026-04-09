# 测试API数据获取
$apiUrl = "https://api.tangyiyi.dpdns.org/api/list?type=artwork"

Write-Host "Testing API data fetch from: $apiUrl"

try {
    # 直接调用API
    $response = Invoke-WebRequest -Uri $apiUrl -Method GET -ErrorAction Stop
    Write-Host "API response status: $($response.StatusCode)"
    
    if ($response.StatusCode -eq 200) {
        # 解析JSON响应
        $data = $response.Content | ConvertFrom-Json
        Write-Host "API response data: $($data | ConvertTo-Json -Depth 3)"
        Write-Host "Number of artworks: $($data.data.Length)"
    }
} catch {
    Write-Host "Error testing API: $($_.Exception.Message)"
}