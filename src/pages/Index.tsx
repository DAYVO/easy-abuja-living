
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

  const quickStats = [
    { label: 'Active Outages', value: '12', area: 'Across 8 zones' },
    { label: 'Safety Alerts', value: '3', area: 'Last 2 hours' },
    { label: 'Community Reports', value: '247', area: 'Today' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <NavigationHeader />
      
      {/* Hero Section */}
      <div className="px-4 py-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            LiveEasy.ng
          </h1>
          <p className="text-gray-300 mb-6">
            Real-time intelligence for Abuja residents. Power, safety, traffic, and more.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {quickStats.map((stat, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700 p-3">
                <div className="text-lg font-bold text-green-400">{stat.value}</div>
                <div className="text-xs text-gray-300">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.area}</div>
              </Card>
            ))}
          </div>

          {/* Module Navigation */}
          <div className="flex gap-2 mb-6 overflow-x-auto">
            <Button
              variant={activeModule === 'overview' ? 'default' : 'outline'}
              onClick={() => setActiveModule('overview')}
              className="whitespace-nowrap"
            >
              Overview
            </Button>
            <Button
              variant={activeModule === 'power' ? 'default' : 'outline'}
              onClick={() => setActiveModule('power')}
              className="whitespace-nowrap"
            >
              PowerMap
            </Button>
            <Button
              variant={activeModule === 'safety' ? 'default' : 'outline'}
              onClick={() => setActiveModule('safety')}
              className="whitespace-nowrap"
            >
              SafeCommute
            </Button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {activeModule === 'overview' && (
            <div className="space-y-6">
              <PowerMap isCompact />
              <SafeCommute isCompact />
            </div>
          )}
          {activeModule === 'power' && <PowerMap />}
          {activeModule === 'safety' && <SafeCommute />}
        </div>
      </div>

      {/* Floating Action Button */}
      <Button
        onClick={() => setShowReportForm(true)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 shadow-lg"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {/* Report Submission Modal */}
      {showReportForm && (
        <ReportSubmission onClose={() => setShowReportForm(false)} />
      )}
    </div>
  );
};

export default Index;
