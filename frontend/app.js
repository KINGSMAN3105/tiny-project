// app.js
async function fetchData() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '<p>Loading...</p>';
    
    // IMPORTANT: Replace YOUR_EC2_PUBLIC_IP with your actual EC2 public IP
    const EC2_IP = '52.91.31.82';
    
    try {
        const response = await fetch(`http://${EC2_IP}:5000/api/hello`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        resultDiv.innerHTML = `
            <h3>Response from Backend:</h3>
            <p><strong>Message:</strong> ${data.message}</p>
            <p><strong>Timestamp:</strong> ${data.timestamp}</p>
            <p><strong>Server:</strong> ${data.server}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = `
            <p style="color: red;"><strong>Error:</strong> ${error.message}</p>
            <p>Make sure the backend server is running and accessible.</p>
        `;
        console.error('Fetch error:', error);
    }
}

// Auto-fetch when page loads (optional)
// window.onload = fetchData;
