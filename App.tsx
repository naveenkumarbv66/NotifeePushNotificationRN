import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert } from 'react-native';
import NotificationTestUI from './components/NotificationTestUI';
import NotificationService from './services/NotificationService';

export default function App() {
  useEffect(() => {
    // Initialize notification service when app starts
    const initializeNotifications = async () => {
      try {
        await NotificationService.initialize();
        console.log('App: Notification service initialized');
      } catch (error) {
        console.error('App: Failed to initialize notification service:', error);
        Alert.alert(
          'Notification Error',
          'Failed to initialize notifications. Please check your configuration.'
        );
      }
    };

    initializeNotifications();
  }, []);

  const handleTokenCopied = (token: string) => {
    console.log('FCM Token copied:', token);
    // You can add additional logic here, like sending to analytics
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <NotificationTestUI onTokenCopied={handleTokenCopied} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
