import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../lib/api';
import { CalendarSource } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { RefreshCw, Calendar, Mail, ExternalLink } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [selectedCalendar, setSelectedCalendar] = useState<CalendarSource | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const { data: calendars = [], isLoading, refetch } = useQuery({
    queryKey: ['calendar-sources'],
    queryFn: apiService.getCalendarSources,
  });

  const activeCalendars = calendars.filter(cal => cal.isActive);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
      // Simulate calendar data refresh
      await new Promise(resolve => setTimeout(resolve, 1000));
    } finally {
      setRefreshing(false);
    }
  };

  const handleOpenInNewTab = (calendar: CalendarSource) => {
    window.open(calendar.url, '_blank');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading calendars...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Select Calendar</h1>
          <p className="text-gray-600 mt-1">Choose a calendar to view events and schedule</p>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={refreshing}
          variant="primary"
          className="flex items-center space-x-2"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Calendar</span>
        </Button>
      </div>

      {/* Calendar Selection Grid */}
      {activeCalendars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCalendars.map((calendar) => (
            <Card
              key={calendar.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
                selectedCalendar?.id === calendar.id 
                  ? 'ring-2 ring-blue-500 bg-blue-50/50' 
                  : 'hover:border-blue-200'
              }`}
              onClick={() => setSelectedCalendar(calendar)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-1 truncate">
                      {calendar.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                      <Mail className="h-3 w-3" />
                      <span className="truncate">{calendar.email}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {calendar.type} Calendar
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Calendars</h3>
            <p className="text-gray-600 mb-4">
              There are no active calendar sources configured. Contact your administrator to add calendars.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Selected Calendar Details */}
      {selectedCalendar && (
        <Card className="border-blue-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-3">
                <Calendar className="h-6 w-6 text-blue-600" />
                <span>{selectedCalendar.name}</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Badge variant="success">ICAL Calendar</Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenInNewTab(selectedCalendar)}
                  className="flex items-center space-x-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Open in new tab</span>
                </Button>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{selectedCalendar.email}</p>
          </CardHeader>
          <CardContent>
            {/* Calendar View Placeholder */}
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Calendar View</h3>
                <p className="text-gray-600">
                  Calendar events would be displayed here in a production environment.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};