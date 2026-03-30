import notifee, { TriggerType, RepeatFrequency, AndroidImportance } from '@notifee/react-native';
import { Platform } from 'react-native';

export const initNotifications = async () => {
  await notifee.requestPermission();

  if (Platform.OS === 'android') {
    await notifee.createChannel({
      id: 'daily',
      name: 'Daily Notification',
      importance: AndroidImportance.DEFAULT,
    });
  }
};

export const scheduleDailyAt9 = async () => {
  await notifee.cancelTriggerNotifications();

  const now = new Date();
  const triggerDate = new Date();
  triggerDate.setHours(9, 0, 0, 0);

  if (triggerDate < now) {
    triggerDate.setDate(triggerDate.getDate() + 1);
  }

  await notifee.createTriggerNotification(
    {
      title: 'Good morning!',
      body: 'Do something good today ✨',
      android: {
        channelId: 'daily',
        smallIcon: 'ic_launcher',
      },
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: triggerDate.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
      alarmManager: { allowWhileIdle: true },
    }
  );
};

export const cancelDaily = async () => {
  await notifee.cancelTriggerNotifications();
};