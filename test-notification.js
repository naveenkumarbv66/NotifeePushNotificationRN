/**
 * Test script for sending push notifications via FCM
 * 
 * This script demonstrates how to send test notifications to your app
 * using Firebase Cloud Messaging REST API.
 * 
 * Usage:
 * 1. Get your FCM token from the app
 * 2. Get your server key from Firebase Console > Project Settings > Cloud Messaging
 * 3. Update the variables below
 * 4. Run: node test-notification.js
 */

const https = require('https');

// Configuration - Update these values
const FCM_TOKEN = 'YOUR_FCM_TOKEN_HERE'; // Get this from the app
const SERVER_KEY = 'YOUR_SERVER_KEY_HERE'; // Get this from Firebase Console

// Notification payload
const notification = {
  to: FCM_TOKEN,
  notification: {
    title: 'Test Notification',
    body: 'This is a test notification from FCM!',
    sound: 'default',
  },
  data: {
    type: 'test',
    timestamp: new Date().toISOString(),
    customData: 'Hello from server!',
  },
  priority: 'high',
};

// Send notification
function sendNotification() {
  const postData = JSON.stringify(notification);
  
  const options = {
    hostname: 'fcm.googleapis.com',
    port: 443,
    path: '/fcm/send',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData),
      'Authorization': `key=${SERVER_KEY}`,
    },
  };

  const req = https.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    
    res.setEncoding('utf8');
    res.on('data', (chunk) => {
      console.log(`Response: ${chunk}`);
    });
    
    res.on('end', () => {
      console.log('Notification sent successfully!');
    });
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
  });

  req.write(postData);
  req.end();
}

// Validation
if (FCM_TOKEN === 'YOUR_FCM_TOKEN_HERE') {
  console.error('❌ Please update FCM_TOKEN with your actual token from the app');
  process.exit(1);
}

if (SERVER_KEY === 'YOUR_SERVER_KEY_HERE') {
  console.error('❌ Please update SERVER_KEY with your actual server key from Firebase Console');
  process.exit(1);
}

console.log('🚀 Sending test notification...');
console.log(`📱 Target: ${FCM_TOKEN.substring(0, 20)}...`);
console.log(`🔑 Server Key: ${SERVER_KEY.substring(0, 20)}...`);
console.log('');

sendNotification();
