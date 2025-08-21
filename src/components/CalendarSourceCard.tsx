import React from 'react';
import { CalendarSource } from '../types';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { Eye, EyeOff, Trash2, Calendar, Mail, Link as LinkIcon } from 'lucide-react';
import { Button } from './ui/Button';

interface CalendarSourceCardProps {
  source: CalendarSource;
  onToggleActive: (id: string, isActive: boolean) => void;
  onDelete: (id: string) => void;
  isAdmin?: boolean;
}

export const CalendarSourceCard: React.FC<CalendarSourceCardProps> = ({
  source,
  onToggleActive,
  onDelete,
  isAdmin = false
}) => {
  return (
    <Card className={`transition-all duration-200 hover:shadow-md ${
      source.isActive 
        ? 'border-green-200 bg-green-50/50' 
        : 'border-gray-200 bg-gray-50/50'
    }`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-white rounded-lg border">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-gray-900 truncate">
                  {source.name}
                </h3>
                <Badge variant={source.isActive ? 'success' : 'secondary'}>
                  {source.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate">{source.email}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <LinkIcon className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate font-mono text-xs">{source.url}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {source.type}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {isAdmin && (
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onToggleActive(source.id, !source.isActive)}
                className={`hover:bg-gray-100 ${
                  source.isActive ? 'text-green-600' : 'text-gray-400'
                }`}
                title={source.isActive ? 'Hide calendar' : 'Show calendar'}
              >
                {source.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(source.id)}
                className="hover:bg-red-50 text-red-600 hover:text-red-700"
                title="Delete calendar"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};