import PushNotification from 'react-native-push-notification';
import messaging from '@react-native-firebase/messaging';
import { Platform, Alert } from 'react-native';

export class NotificationService {
  private static instance: NotificationService;
  private fcmToken: string | null = null;

  private constructor() {}

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Initialize notification service
   */
  public async initialize(): Promise<void> {
    try {
      // Configure PushNotification
      this.configurePushNotification();
      
      // Request permission for notifications
      await this.requestPermission();
      
      // Get FCM token
      await this.getFCMToken();
      
      // Set up message handlers
      this.setupMessageHandlers();
      
      console.log('Notification service initialized successfully');
    } catch (error) {
      console.error('Failed to initialize notification service:', error);
    }
  }

  /**
   * Request notification permissions
   */
  private async requestPermission(): Promise<boolean> {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Authorization status:', authStatus);
        return true;
      } else {
        console.log('Notification permission denied');
        return false;
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
      return false;
    }
  }

  /**
   * Get FCM token
   */
  private async getFCMToken(): Promise<void> {
    try {
      const token = await messaging().getToken();
      this.fcmToken = token;
      console.log('FCM Token:', token);
      
      // You can send this token to your server here
      // await this.sendTokenToServer(token);
    } catch (error) {
      console.error('Error getting FCM token:', error);
    }
  }

  /**
   * Get current FCM token
   */
  public getToken(): string | null {
    return this.fcmToken;
  }

  /**
   * Configure PushNotification
   */
  private configurePushNotification(): void {
    // Create notification channels for Android
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: 'default',
          channelName: 'Default Channel',
          channelDescription: 'Default notification channel',
          playSound: true,
          soundName: 'default',
          importance: 4, // High importance
          vibrate: true,
        },
        (created) => console.log(`Channel 'default' created:`, created)
      );

      PushNotification.createChannel(
        {
          channelId: 'fcm_default_channel',
          channelName: 'FCM Default Channel',
          channelDescription: 'FCM notification channel',
          playSound: true,
          soundName: 'default',
          importance: 4, // High importance
          vibrate: true,
        },
        (created) => console.log(`Channel 'fcm_default_channel' created:`, created)
      );
    }

    PushNotification.configure({
      // (optional) Called when Token is generated (iOS and Android)
      onRegister: function (token) {
        console.log('TOKEN:', token);
      },

      // (required) Called when a remote is received or opened, or local notification is opened
      onNotification: function (notification) {
        console.log('NOTIFICATION:', notification);
        
        // process the notification
        if (notification.userInteraction) {
          // Notification was opened by user
          Alert.alert(
            'Notification Pressed',
            `Title: ${notification.title}\nMessage: ${notification.message}`,
            [{ text: 'OK' }]
          );
        }
      },

      // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
      onAction: function (notification) {
        console.log('ACTION:', notification.action);
        console.log('NOTIFICATION:', notification);
      },

      // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
      onRegistrationError: function(err) {
        console.error(err.message, err);
      },

      // IOS ONLY (optional): default: all - Permissions to register.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      // Should the initial notification be popped automatically
      // default: true
      popInitialNotification: true,

      /**
       * (optional) default: true
       * - Specified if permissions (ios) and token (android and ios) will requested or not,
       * - if not, you must call PushNotificationsHandler.requestPermissions() later
       * - if you are not using remote notification or do not have Firebase installed, use this:
       *     requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: true,
    });
  }

  /**
   * Set up message handlers
   */
  private setupMessageHandlers(): void {
    // Handle background messages
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log('Message handled in the background!', remoteMessage);
      
      // Display notification using PushNotification
      await this.displayNotification({
        title: remoteMessage.notification?.title || 'Background Message',
        body: remoteMessage.notification?.body || 'You have a new message',
        data: remoteMessage.data,
        imageUrl: remoteMessage.notification?.android?.imageUrl,
        channelId: 'fcm_default_channel',
      });
    });

    // Handle foreground messages
    messaging().onMessage(async (remoteMessage) => {
      console.log('A new FCM message arrived!', remoteMessage);
      
      // Display notification using PushNotification
      await this.displayNotification({
        title: remoteMessage.notification?.title || 'Foreground Message',
        body: remoteMessage.notification?.body || 'You have a new message',
        data: remoteMessage.data,
        imageUrl: remoteMessage.notification?.android?.imageUrl,
        channelId: 'fcm_default_channel',
      });
    });

    // Handle notification opened app
    messaging().onNotificationOpenedApp((remoteMessage) => {
      console.log('Notification caused app to open from background state:', remoteMessage);
      this.handleNotificationPress(remoteMessage);
    });

    // Check if app was opened from a notification
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log('Notification caused app to open from quit state:', remoteMessage);
          this.handleNotificationPress(remoteMessage);
        }
      });
  }

  /**
   * Display notification using PushNotification
   */
  public async displayNotification({
    title,
    body,
    data,
    imageUrl,
    channelId = 'default',
  }: {
    title: string;
    body: string;
    data?: any;
    imageUrl?: string;
    channelId?: string;
  }): Promise<void> {
    try {
      const notificationConfig: any = {
        title,
        message: body,
        data,
        playSound: true,
        soundName: 'default',
        importance: 'high',
        priority: 'high',
        channelId, // Use the provided channel ID
      };

      // Add image if provided
      if (imageUrl) {
        notificationConfig.bigPictureUrl = imageUrl;
        notificationConfig.largeIcon = imageUrl;
      }

      PushNotification.localNotification(notificationConfig);
    } catch (error) {
      console.error('Error displaying notification:', error);
    }
  }

  /**
   * Handle notification press
   */
  private handleNotificationPress(remoteMessage: any): void {
    Alert.alert(
      'Notification Pressed',
      `Title: ${remoteMessage.notification?.title}\nBody: ${remoteMessage.notification?.body}`,
      [{ text: 'OK' }]
    );
  }

  /**
   * Send token to server (implement based on your backend)
   */
  private async sendTokenToServer(token: string): Promise<void> {
    try {
      // Implement your server API call here
      console.log('Sending token to server:', token);
      // Example:
      // await fetch('YOUR_SERVER_ENDPOINT', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ token, userId: 'user_id' }),
      // });
    } catch (error) {
      console.error('Error sending token to server:', error);
    }
  }

  /**
   * Schedule a local notification for testing
   */
  public async scheduleTestNotification(): Promise<void> {
    try {
      PushNotification.localNotification({
        title: 'Test Notification',
        message: 'This is a test notification from PushNotification!',
        playSound: true,
        soundName: 'default',
        importance: 'high',
        priority: 'high',
        channelId: 'default',
      });
    } catch (error) {
      console.error('Error scheduling test notification:', error);
    }
  }

  /**
   * Get notification settings
   */
  public async getNotificationSettings(): Promise<any> {
    try {
      // For react-native-push-notification, we'll return a simple status
      return {
        authorizationStatus: 2, // Assume authorized for now
        alert: true,
        badge: true,
        sound: true,
      };
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return null;
    }
  }
}

export default NotificationService.getInstance();
