import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../lib/api';
import { AddCalendarData } from '../types';
import { CalendarSourceCard } from '../components/CalendarSourceCard';
import { AddCalendarDialog } from '../components/AddCalendarDialog';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Plus, Calendar } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: calendarSources = [], isLoading } = useQuery({
    queryKey: ['calendar-sources'],
    queryFn: apiService.getCalendarSources,
  });

  const addCalendarMutation = useMutation({
    mutationFn: apiService.addCalendarSource,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-sources'] });
    },
  });

  const toggleActiveMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      apiService.updateCalendarSource(id, { isActive }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-sources'] });
    },
  });

  const deleteCalendarMutation = useMutation({
    mutationFn: apiService.deleteCalendarSource,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-sources'] });
    },
  });

  const handleAddCalendar = async (data: AddCalendarData) => {
    await addCalendarMutation.mutateAsync(data);
  };

  const handleToggleActive = (id: string, isActive: boolean) => {
    toggleActiveMutation.mutate({ id, isActive });
  };

  const handleDeleteCalendar = (id: string) => {
    if (window.confirm('Are you sure you want to delete this calendar source?')) {
      deleteCalendarMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600 mt-1">Manage shared Outlook calendar sources and visibility</p>
        </div>
      </div>

      {/* Calendar Sources Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Calendar Sources</CardTitle>
              <CardDescription>
                Configure and manage calendar sources that will be available to users
              </CardDescription>
            </div>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              variant="primary"
              className="flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Calendar</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Calendar className="h-8 w-8 animate-pulse text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600">Loading calendar sources...</p>
              </div>
            </div>
          ) : calendarSources.length > 0 ? (
            <div className="space-y-4">
              {calendarSources.map((source) => (
                <CalendarSourceCard
                  key={source.id}
                  source={source}
                  onToggleActive={handleToggleActive}
                  onDelete={handleDeleteCalendar}
                  isAdmin={true}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Calendar Sources</h3>
              <p className="text-gray-600 mb-4">
                Get started by adding your first calendar source.
              </p>
              <Button
                onClick={() => setIsAddDialogOpen(true)}
                variant="primary"
                className="flex items-center space-x-2 mx-auto"
              >
                <Plus className="h-4 w-4" />
                <span>Add Calendar Source</span>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sources</p>
                <p className="text-2xl font-bold text-gray-900">{calendarSources.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Sources</p>
                <p className="text-2xl font-bold text-green-600">
                  {calendarSources.filter(s => s.isActive).length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Inactive Sources</p>
                <p className="text-2xl font-bold text-gray-500">
                  {calendarSources.filter(s => !s.isActive).length}
                </p>
              </div>
              <div className="p-3 bg-gray-100 rounded-full">
                <Calendar className="h-6 w-6 text-gray-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Calendar Dialog */}
      <AddCalendarDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSubmit={handleAddCalendar}
        isLoading={addCalendarMutation.isPending}
      />
    </div>
  );
};