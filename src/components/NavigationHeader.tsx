
import React from 'react';
import { Card } from '@/components/ui/card';
import { Bell, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const NavigationHeader = () => {
  return (
    <div className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 group">
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-green-400 to-blue-400 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
            <span className="text-sm lg:text-base font-bold text-gray-900">LE</span>
          </div>
          <span className="font-semibold text-base lg:text-lg transition-colors duration-200 group-hover:text-green-400">LiveEasy.ng</span>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-3">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white transition-all duration-200 hover:scale-105 w-9 h-9 lg:w-10 lg:h-10">
            <Bell className="h-5 w-5 lg:h-6 lg:w-6 transition-transform duration-200 hover:animate-pulse" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white transition-all duration-200 hover:scale-105 w-9 h-9 lg:w-10 lg:h-10">
            <Share className="h-5 w-5 lg:h-6 lg:w-6 transition-transform duration-200" />
          </Button>
        </div>
      </div>
    </div>
  );
};
