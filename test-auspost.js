const axios = require('axios');

async function getTrackingInfo(trackingNumber) {
  try {
    const response = await axios.get('https://digitalapi.auspost.com.au/shipping/v1/track', {
      params: {
        tracking_ids: trackingNumber
      },
      headers: {
        'api-key': '8ba91b84-ca46-40e6-9680-77e55e3c5942', // 替换为你的 API Key
        'Accept': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Fetch tracking failed:', error.response ? error.response.data : error.message);
  }
}

// 调用示例
getTrackingInfo('2FWZ50008569').then(data => console.log(data));