import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User } from 'lucide-react';
import Layout from '@/components/Layout';
import { counsellorSlots } from '@/data/mockData';

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState('2025-01-15');
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const dates = ['2025-01-15', '2025-01-16', '2025-01-17', '2025-01-18'];
  const filteredSlots = counsellorSlots.filter(slot => slot.date === selectedDate);

  const handleBookSlot = (slotId: number) => {
    setSelectedSlot(slotId);
    // In a real app, this would make an API call
    alert('Booking confirmed! You will receive a confirmation email shortly.');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Book a Session</h2>
          <p className="text-gray-600">Schedule time with our professional counsellors</p>
        </div>

        {/* Date Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              Select Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {dates.map((date) => (
                <Button
                  key={date}
                  variant={selectedDate === date ? "default" : "outline"}
                  onClick={() => setSelectedDate(date)}
                  className={selectedDate === date ? "bg-blue-500 hover:bg-blue-600" : ""}
                >
                  {new Date(date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Slots */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-green-500" />
              Available Slots
            </CardTitle>
            <CardDescription>
              {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredSlots.map((slot) => (
                <div
                  key={slot.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    slot.status === 'booked'
                      ? 'border-gray-200 bg-gray-50 opacity-60'
                      : selectedSlot === slot.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 cursor-pointer'
                  }`}
                  onClick={() => slot.status === 'available' && setSelectedSlot(slot.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-lg font-semibold text-gray-900">
                        {slot.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        {slot.counsellor}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={slot.status === 'available' ? 'default' : 'secondary'}
                        className={slot.status === 'available' ? 'bg-green-500' : ''}
                      >
                        {slot.status === 'available' ? 'Available' : 'Booked'}
                      </Badge>
                      {slot.status === 'available' && selectedSlot === slot.id && (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookSlot(slot.id);
                          }}
                          className="bg-blue-500 hover:bg-blue-600"
                        >
                          Book Now
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-blue-900">Need immediate help?</h3>
              <p className="text-sm text-blue-700">
                Call our crisis hotline: <strong>988</strong> (24/7 support)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}