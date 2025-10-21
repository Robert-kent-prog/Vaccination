import { useState, useEffect } from 'react';
import type { Notification } from '../types';

export const useNotifications = (userId: string) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window) {
      setPermission(Notification.permission);
      
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(setPermission);
      }
    }

    // Load notifications for user
    loadNotifications();
  }, [userId]);

  const loadNotifications = async () => {
    // Simulate loading notifications - in real implementation, fetch from API
    const mockNotifications: Notification[] = [
      {
        id: 'notif_1',
        userId,
        type: 'reminder',
        title: 'Vaccination Due Tomorrow',
        message: 'Emma Johnson has DPT dose 2 due tomorrow at Community Health Center A',
        childId: 'child_1',
        vaccineId: 'dpt2',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        read: false,
        createdAt: new Date().toISOString(),
        priority: 'high',
        channels: ['push', 'sms'],
        escalated: false,
      },
      {
        id: 'notif_2',
        userId,
        type: 'overdue',
        title: 'Overdue Vaccination',
        message: 'Liam Smith is 3 days overdue for Measles vaccination',
        childId: 'child_2',
        vaccineId: 'measles1',
        read: false,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        priority: 'urgent',
        channels: ['push', 'sms', 'email'],
        escalated: true,
      },
    ];

    setNotifications(mockNotifications);
  };

  const sendNotification = (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setNotifications(prev => [newNotification, ...prev]);

    // Send browser notification if permission granted
    if (permission === 'granted' && notification.channels.includes('push')) {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/vaccination-icon.png',
        badge: '/badge-icon.png',
        tag: notification.type,
        requireInteraction: notification.priority === 'urgent',
      });
    }

    // Simulate SMS/Email sending
    if (notification.channels.includes('sms')) {
      console.log('SMS sent:', notification.message);
    }
    if (notification.channels.includes('email')) {
      console.log('Email sent:', notification.message);
    }
    if (notification.channels.includes('voice')) {
      console.log('Voice call initiated:', notification.message);
    }

    return newNotification;
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const snoozeNotification = (notificationId: string, snoozeUntil: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, snoozeUntil } : n)
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const scheduleReminder = (
    childId: string,
    vaccineId: string,
    dueDate: string,
    reminderDays: number[] = [7, 3, 1, 0]
  ) => {
    const dueDateTime = new Date(dueDate);
    
    reminderDays.forEach(days => {
      const reminderDate = new Date(dueDateTime);
      reminderDate.setDate(reminderDate.getDate() - days);
      
      if (reminderDate > new Date()) {
        // Schedule reminder - in real implementation, this would be handled by backend
        console.log(`Reminder scheduled for ${reminderDate.toISOString()}`);
      }
    });
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const urgentCount = notifications.filter(n => n.priority === 'urgent' && !n.read).length;

  return {
    notifications,
    unreadCount,
    urgentCount,
    permission,
    sendNotification,
    markAsRead,
    markAllAsRead,
    snoozeNotification,
    deleteNotification,
    scheduleReminder,
    loadNotifications,
  };
};