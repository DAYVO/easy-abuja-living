
import React, { useState } from 'react';
import { PowerMap } from '@/components/PowerMap';
import { SafeCommute } from '@/components/SafeCommute';
import { ReportSubmission } from '@/components/ReportSubmission';
import { NavigationHeader } from '@/components/NavigationHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus } from 'lucide-react';

const Index = () => {
  const [activeModule, setActiveModule] = useState<'power' | 'safety' | 'overview'>('overview');
  const [showReportForm, setShowReportForm] = useState(false);

  const quickStats = [{
    label: 'Active Outages',
    value: '12',
    area: 'Across 8 zones'
  }, {
    label: 'Safety Alerts',
    value: '3',
    area: 'Last 2 hours'
  }, {
    label: 'Community Reports',
    value: '247',
    area: 'Today'
  }];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <NavigationHeader />
      
      {/* Hero Section */}
      <div className="px-4 lg:px-8 py-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent animate-fade-in">
            LiveEasy.ng
          </h1>
          <p className="text-gray-300 mb-6 text-base lg:text-lg animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Real-time intelligence for Abuja residents. Power, safety, traffic, and more.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-6 mb-6 max-w-4xl">
            {quickStats.map((stat, index) => (
              <Card 
                key={index} 
                className="bg-gray-800/50 border-gray-700 p-3 lg:p-4 hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 animate-fade-in col-span-1 xl:col-span-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-lg lg:text-xl font-bold text-green-400 transition-colors duration-200">{stat.value}</div>
                <div className="text-xs lg:text-sm text-gray-300 transition-colors duration-200">{stat.label}</div>
                <div className="text-xs text-gray-500 transition-colors duration-200">{stat.area}</div>
              </Card>
            ))}
          </div>

          {/* Module Navigation */}
          <div className="flex gap-2 lg:gap-4 mb-6 overflow-x-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button 
              variant={activeModule === 'overview' ? 'default' : 'outline'} 
              onClick={() => setActiveModule('overview')} 
              className={`whitespace-nowrap transition-all duration-200 hover:scale-105 px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base ${
                activeModule === 'overview' 
                  ? 'bg-primary text-white hover:bg-primary/90' 
                  : 'border-gray-600 text-gray-300 bg-transparent hover:bg-gray-700 hover:text-white'
              }`}
            >
              Overview
            </Button>
            <Button 
              variant={activeModule === 'power' ? 'default' : 'outline'} 
              onClick={() => setActiveModule('power')} 
              className={`whitespace-nowrap transition-all duration-200 hover:scale-105 px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base ${
                activeModule === 'power' 
                  ? 'bg-primary text-white hover:bg-primary/90' 
                  : 'border-gray-600 text-gray-300 bg-transparent hover:bg-gray-700 hover:text-white'
              }`}
            >
              PowerMap
            </Button>
            <Button 
              variant={activeModule === 'safety' ? 'default' : 'outline'} 
              onClick={() => setActiveModule('safety')} 
              className={`whitespace-nowrap transition-all duration-200 hover:scale-105 px-4 lg:px-6 py-2 lg:py-3 text-sm lg:text-base ${
                activeModule === 'safety' 
                  ? 'bg-primary text-white hover:bg-primary/90' 
                  : 'border-gray-600 text-gray-300 bg-transparent hover:bg-gray-700 hover:text-white'
              }`}
            >
              SafeCommute
            </Button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="px-4 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          {activeModule === 'overview' && (
            <div className="space-y-6 lg:space-y-8">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
                <PowerMap isCompact />
                <SafeCommute isCompact />
              </div>
            </div>
          )}
          {activeModule === 'power' && (
            <div className="max-w-5xl mx-auto">
              <PowerMap />
            </div>
          )}
          {activeModule === 'safety' && (
            <div className="max-w-5xl mx-auto">
              <SafeCommute />
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <Button 
        onClick={() => setShowReportForm(true)} 
        className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 rounded-full w-14 h-14 lg:w-16 lg:h-16 bg-green-500 hover:bg-green-600 shadow-lg transition-all duration-300 hover:scale-110 animate-bounce-intro" 
        size="icon"
      >
        <Plus className="h-6 w-6 lg:h-7 lg:w-7 transition-transform duration-200" />
      </Button>

      {/* Report Submission Modal */}
      {showReportForm && <ReportSubmission onClose={() => setShowReportForm(false)} />}
    </div>
  );
};

export default Index;
