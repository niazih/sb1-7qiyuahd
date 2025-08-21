import { CalendarSource, CalendarEvent, AddCalendarData } from '../types';

// Mock data for demonstration
let mockCalendarSources: CalendarSource[] = [
  {
    id: '1',
    name: 'Sales Team Calendar',
    email: 'sales@company.com',
    url: 'https://example.com/sales-calendar.ics',
    type: 'ICAL',
    isActive: true,
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Marketing Events',
    email: 'marketing@company.com',
    url: 'https://example.com/marketing-calendar.ics',
    type: 'ICAL',
    isActive: true,
    createdAt: new Date('2024-01-20')
  }
];

let mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Q1 Sales Review',
    description: 'Quarterly sales performance review meeting',
    location: 'Conference Room A',
    startTime: new Date('2024-12-20T10:00:00'),
    endTime: new Date('2024-12-20T11:30:00'),
    calendarSourceId: '1'
  },
  {
    id: '2',
    title: 'Product Launch Planning',
    description: 'Strategy meeting for upcoming product launch',
    location: 'Marketing Department',
    startTime: new Date('2024-12-22T14:00:00'),
    endTime: new Date('2024-12-22T15:30:00'),
    calendarSourceId: '2'
  }
];

class ApiService {
  private delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getCalendarSources(): Promise<CalendarSource[]> {
    await this.delay();
    return [...mockCalendarSources];
  }

  async addCalendarSource(data: AddCalendarData): Promise<CalendarSource> {
    await this.delay();
    
    const newSource: CalendarSource = {
      id: String(Date.now()),
      ...data,
      isActive: true,
      createdAt: new Date()
    };
    
    mockCalendarSources.push(newSource);
    return newSource;
  }

  async updateCalendarSource(id: string, updates: Partial<CalendarSource>): Promise<CalendarSource> {
    await this.delay();
    
    const index = mockCalendarSources.findIndex(source => source.id === id);
    if (index === -1) throw new Error('Calendar source not found');
    
    mockCalendarSources[index] = { ...mockCalendarSources[index], ...updates };
    return mockCalendarSources[index];
  }

  async deleteCalendarSource(id: string): Promise<void> {
    await this.delay();
    
    const index = mockCalendarSources.findIndex(source => source.id === id);
    if (index === -1) throw new Error('Calendar source not found');
    
    mockCalendarSources.splice(index, 1);
  }

  async getCalendarEvents(sourceId?: string): Promise<CalendarEvent[]> {
    await this.delay();
    
    if (sourceId) {
      return mockEvents.filter(event => event.calendarSourceId === sourceId);
    }
    
    return [...mockEvents];
  }

  async refreshCalendar(sourceId: string): Promise<CalendarEvent[]> {
    await this.delay(1000); // Simulate longer refresh time
    return this.getCalendarEvents(sourceId);
  }
}

export const apiService = new ApiService();