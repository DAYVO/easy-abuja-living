
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { X, MapPin, Zap, Shield, Car, Droplets } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ReportSubmissionProps {
  onClose: () => void;
}

export const ReportSubmission: React.FC<ReportSubmissionProps> = ({ onClose }) => {
  const [reportType, setReportType] = useState<string>('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const reportTypes = [
    { id: 'power', label: 'Power Outage', icon: Zap, color: 'text-yellow-400' },
    { id: 'safety', label: 'Safety Alert', icon: Shield, color: 'text-red-400' },
    { id: 'traffic', label: 'Traffic Issue', icon: Car, color: 'text-blue-400' },
    { id: 'flooding', label: 'Flooding', icon: Droplets, color: 'text-cyan-400' },
  ];

  const locations = [
    'Wuse II', 'Lugbe', 'Kubwa', 'Nyanya', 'Gwagwalada', 'Mararaba',
    'Garki', 'Asokoro', 'Utako', 'Jahi', 'Lokogoma', 'Kuje'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reportType || !location || !description.trim()) {
      toast({
        title: "Please fill all fields",
        description: "Report type, location, and description are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Report submitted successfully!",
      description: "Thank you for keeping the community informed.",
    });
    
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700 max-h-[90vh] overflow-y-auto">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-green-400" />
              Submit Report
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Report Type Selection */}
            <div>
              <Label className="text-white mb-2 block">What are you reporting?</Label>
              <div className="grid grid-cols-2 gap-2">
                {reportTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setReportType(type.id)}
                    className={`p-3 rounded-lg border transition-colors ${
                      reportType === type.id
                        ? 'border-green-500 bg-green-500/20'
                        : 'border-gray-600 bg-gray-700/30 hover:bg-gray-700/50'
                    }`}
                  >
                    <type.icon className={`h-5 w-5 mx-auto mb-1 ${type.color}`} />
                    <div className="text-xs text-white">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location" className="text-white">Location</Label>
              <select
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full mt-1 p-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                required
              >
                <option value="">Select your area</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-white">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe the situation..."
                className="mt-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                rows={3}
                required
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </Button>
          </form>

          <div className="mt-4 p-3 bg-gray-700/30 rounded-lg">
            <p className="text-xs text-gray-400">
              Your report is anonymous and helps keep the community informed. 
              False reports may be removed by moderators.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
