import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { AddCalendarData } from '../types';

const addCalendarSchema = z.object({
  name: z.string().min(1, 'Calendar name is required'),
  email: z.string().email('Valid email is required'),
  url: z.string().url('Valid URL is required'),
  type: z.enum(['ICAL', 'HTML'], { required_error: 'Calendar type is required' }),
});

interface AddCalendarDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AddCalendarData) => Promise<void>;
  isLoading: boolean;
}

export const AddCalendarDialog: React.FC<AddCalendarDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading
}) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<AddCalendarData>({
    resolver: zodResolver(addCalendarSchema),
  });

  const handleFormSubmit = async (data: AddCalendarData) => {
    try {
      await onSubmit(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Failed to add calendar:', error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Calendar Source</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6 p-6 pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Calendar Name
              </label>
              <Input
                id="name"
                placeholder="e.g., Sales Team Calendar"
                {...register('name')}
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Mailbox
              </label>
              <Input
                id="email"
                type="email"
                placeholder="e.g., sales@company.com"
                {...register('email')}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
              Calendar URL
            </label>
            <Input
              id="url"
              placeholder="https://outlook.office365.com/calendar/..."
              {...register('url')}
              className={errors.url ? 'border-red-500' : ''}
            />
            {errors.url && (
              <p className="text-red-500 text-sm mt-1">{errors.url.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
              Calendar Type
            </label>
            <Select
              id="type"
              {...register('type')}
              className={errors.type ? 'border-red-500' : ''}
            >
              <option value="">Select calendar type</option>
              <option value="ICAL">ICAL Calendar</option>
              <option value="HTML">HTML Calendar</option>
            </Select>
            {errors.type && (
              <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
            >
              {isLoading ? 'Adding Calendar...' : 'Add Calendar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};