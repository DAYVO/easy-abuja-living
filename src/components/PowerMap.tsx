
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PowerStatus {
  zone: string;
  status: 'on' | 'off' | 'unstable';
  lastUpdated: string;
  reports: number;
}

interface PowerMapProps {
  isCompact?: boolean;
}

export const PowerMap: React.FC<PowerMapProps> = ({ isCompact = false }) => {
  const powerData: PowerStatus[] = [
    { zone: 'Wuse II', status: 'on', lastUpdated: '2 min ago', reports: 3 },
    { zone: 'Lugbe', status: 'off', lastUpdated: '15 min ago', reports: 8 },
    { zone: 'Kubwa', status: 'unstable', lastUpdated: '5 min ago', reports: 2 },
    { zone: 'Nyanya', status: 'on', lastUpdated: '1 min ago', reports: 1 },
    { zone: 'Gwagwalada', status: 'off', lastUpdated: '45 min ago', reports: 12 },
    { zone: 'Mararaba', status: 'on', lastUpdated: '8 min ago', reports: 4 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on': return 'bg-green-500';
      case 'off': return 'bg-red-500';
      case 'unstable': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'on': return 'default';
      case 'off': return 'destructive';
      case 'unstable': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <Card className="bg-gray-800/50 border-gray-700 animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-white">
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
          PowerMap
          <Badge variant="outline" className="ml-auto animate-fade-in">Live</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className={`grid gap-3 ${isCompact ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
          {(isCompact ? powerData.slice(0, 4) : powerData).map((zone, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg border border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105 hover:border-gray-500/70 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${getStatusColor(zone.status)} ${
                    zone.status === 'on' ? 'animate-fade-in-out' : zone.status === 'unstable' ? 'animate-pulse' : ''
                  }`}
                ></div>
                <div>
                  <div className="font-medium text-white transition-colors duration-200">{zone.zone}</div>
                  <div className="text-xs text-gray-400 transition-colors duration-200">{zone.lastUpdated}</div>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={getStatusBadgeVariant(zone.status)} className="mb-1 transition-all duration-200">
                  {zone.status.toUpperCase()}
                </Badge>
                <div className="text-xs text-gray-400 transition-colors duration-200">{zone.reports} reports</div>
              </div>
            </div>
          ))}
        </div>
        
        {isCompact && (
          <div className="mt-3 pt-3 border-t border-gray-600 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <button className="text-sm text-green-400 hover:text-green-300 transition-all duration-200 hover:translate-x-1">
              View all zones →
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
