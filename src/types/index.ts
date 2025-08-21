export interface User {
  id: string;
  username: string;
}

export interface CalendarSource {
  id: string;
  name: string;
  email: string;
  url: string;
  type: 'ICAL' | 'HTML';
  isActive: boolean;
  createdAt: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  location?: string;
  startTime: Date;
  endTime: Date;
  calendarSourceId: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AddCalendarData {
  name: string;
  email: string;
  url: string;
  type: 'ICAL' | 'HTML';
}