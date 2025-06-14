
import React from 'react';
import { Card } from '@/components/ui/card';
import { Bell, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const NavigationHeader = () => {
  return (
    <div className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-400 rounded-lg flex items-center justify-center">
            <span className="text-sm font-bold text-gray-900">LE</span>
          </div>
          <span className="font-semibold">LiveEasy.ng</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-gray-400">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400">
            <Share className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
