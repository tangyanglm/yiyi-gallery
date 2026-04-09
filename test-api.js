// 测试API数据获取
const fetch = require('node-fetch');

// API基础URL
const API_BASE = 'http://127.0.0.1:8787/api';

async function testAPI() {
    console.log('Testing API data fetch...');
    
    try {
        // 直接调用API
        const response = await fetch(`${API_BASE}/list?type=artwork`);
        console.log('API response status:', response.status);
        
        if (response.ok) {
            const data = await response.json();
            console.log('API response data:', data);
            console.log('API response data.data:', data.data);
            console.log('Number of artworks:', data.data.length);
        }
    } catch (error) {
        console.error('Error testing API:', error);
    }
}

// 运行测试
testAPI();