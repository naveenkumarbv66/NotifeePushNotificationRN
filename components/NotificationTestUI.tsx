import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Clipboard,
} from 'react-native';
import NotificationService from '../services/NotificationService';

interface NotificationTestUIProps {
  onTokenCopied?: (token: string) => void;
}

const NotificationTestUI: React.FC<NotificationTestUIProps> = ({ onTokenCopied }) => {
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const [notificationSettings, setNotificationSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadNotificationData();
  }, []);

  const loadNotificationData = async () => {
    try {
      const token = NotificationService.getToken();
      const settings = await NotificationService.getNotificationSettings();
      
      setFcmToken(token);
      setNotificationSettings(settings);
    } catch (error) {
      console.error('Error loading notification data:', error);
    }
  };

  const handleTestNotification = async () => {
    setIsLoading(true);
    try {
      await NotificationService.scheduleTestNotification();
      Alert.alert('Success', 'Test notification sent!');
    } catch (error) {
      Alert.alert('Error', 'Failed to send test notification');
      console.error('Error sending test notification:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToken = async () => {
    if (fcmToken) {
      await Clipboard.setString(fcmToken);
      Alert.alert('Copied', 'FCM Token copied to clipboard!');
      onTokenCopied?.(fcmToken);
    } else {
      Alert.alert('Error', 'No FCM token available');
    }
  };

  const handleRefreshToken = async () => {
    setIsLoading(true);
    try {
      // Re-initialize to get fresh token
      await NotificationService.initialize();
      const token = NotificationService.getToken();
      setFcmToken(token);
      Alert.alert('Success', 'Token refreshed!');
    } catch (error) {
      Alert.alert('Error', 'Failed to refresh token');
      console.error('Error refreshing token:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getAuthorizationStatus = () => {
    if (!notificationSettings) return 'Unknown';
    
    const { authorizationStatus } = notificationSettings;
    switch (authorizationStatus) {
      case 0: return 'Not Determined';
      case 1: return 'Denied';
      case 2: return 'Authorized';
      case 3: return 'Provisional';
      default: return 'Unknown';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifee Push Notifications</Text>
        <Text style={styles.subtitle}>FCM Integration Demo</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Status</Text>
        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>Authorization Status:</Text>
          <Text style={[
            styles.statusValue,
            { color: getAuthorizationStatus() === 'Authorized' ? '#4CAF50' : '#FF9800' }
          ]}>
            {getAuthorizationStatus()}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>FCM Token</Text>
        <View style={styles.tokenCard}>
          <Text style={styles.tokenLabel}>Token:</Text>
          <Text style={styles.tokenValue} numberOfLines={3}>
            {fcmToken || 'No token available'}
          </Text>
          <View style={styles.tokenActions}>
            <TouchableOpacity
              style={[styles.button, styles.copyButton]}
              onPress={handleCopyToken}
              disabled={!fcmToken}
            >
              <Text style={styles.buttonText}>Copy Token</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.refreshButton]}
              onPress={handleRefreshToken}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Test Notifications</Text>
        <TouchableOpacity
          style={[styles.button, styles.testButton]}
          onPress={handleTestNotification}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Sending...' : 'Send Test Notification'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Instructions</Text>
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionText}>
            1. Copy the FCM token above{'\n'}
            2. Use Firebase Console or your server to send a test message{'\n'}
            3. Or use the "Send Test Notification" button for local testing{'\n'}
            4. Make sure your app has notification permissions enabled
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Token ready for server integration!
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    margin: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  statusCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  tokenCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tokenLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  tokenValue: {
    fontSize: 12,
    color: '#333',
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 4,
    marginBottom: 10,
    fontFamily: 'monospace',
  },
  tokenActions: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyButton: {
    backgroundColor: '#4CAF50',
    flex: 1,
  },
  refreshButton: {
    backgroundColor: '#FF9800',
    flex: 1,
  },
  testButton: {
    backgroundColor: '#2196F3',
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  instructionsCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  footer: {
    backgroundColor: '#4CAF50',
    padding: 15,
    margin: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default NotificationTestUI;
