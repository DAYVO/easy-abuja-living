
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, MapPin } from 'lucide-react';

interface SafetyAlert {
  route: string;
  threatLevel: 'low' | 'medium' | 'high';
  description: string;
  timeAgo: string;
  location: string;
}

interface SafeCommuteProps {
  isCompact?: boolean;
}

export const SafeCommute: React.FC<SafeCommuteProps> = ({ isCompact = false }) => {
  const safetyAlerts: SafetyAlert[] = [
    {
      route: 'Airport Road',
      threatLevel: 'medium',
      description: 'Heavy traffic, avoid 6-8 PM',
      timeAgo: '12 min ago',
      location: 'Lugbe Junction'
    },
    {
      route: 'Kubwa Express',
      threatLevel: 'low',
      description: 'All clear, normal flow',
      timeAgo: '5 min ago',
      location: 'Phase 4'
    },
    {
      route: 'Nyanya Bridge',
      threatLevel: 'high',
      description: 'Security checkpoint causing delays',
      timeAgo: '3 min ago',
      location: 'Bridge approach'
    },
    {
      route: 'Gwagwalada Route',
      threatLevel: 'medium',
      description: 'Road construction ongoing',
      timeAgo: '25 min ago',
      location: 'Town center'
    },
  ];

  const getThreatIcon = (level: string) => {
    switch (level) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-400 animate-pulse" />;
      case 'medium': return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
      case 'low': return <Shield className="h-4 w-4 text-green-400" />;
      default: return <Shield className="h-4 w-4 text-gray-400" />;
    }
  };

  const getThreatBadgeVariant = (level: string) => {
    switch (level) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'outline';
    }
  };

  return (
    <Card className="bg-gray-800/50 border-gray-700 animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-white">
          <Shield className="h-5 w-5 text-blue-400 transition-transform duration-200 hover:scale-110" />
          SafeCommute
          <Badge variant="outline" className="ml-auto animate-fade-in">Active</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(isCompact ? safetyAlerts.slice(0, 3) : safetyAlerts).map((alert, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 bg-gray-700/30 rounded-lg border border-gray-600/50 hover:bg-gray-700/50 transition-all duration-300 hover:scale-105 hover:border-gray-500/70 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mt-0.5 transition-transform duration-200 hover:scale-110">
                {getThreatIcon(alert.threatLevel)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-white transition-colors duration-200">{alert.route}</span>
                  <Badge variant={getThreatBadgeVariant(alert.threatLevel)} className="text-xs transition-all duration-200">
                    {alert.threatLevel.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-gray-300 mb-1 transition-colors duration-200">{alert.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400 transition-colors duration-200">
                  <MapPin className="h-3 w-3 transition-transform duration-200" />
                  {alert.location} • {alert.timeAgo}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {isCompact && (
          <div className="mt-3 pt-3 border-t border-gray-600 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <button className="text-sm text-blue-400 hover:text-blue-300 transition-all duration-200 hover:translate-x-1">
              View all routes →
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
