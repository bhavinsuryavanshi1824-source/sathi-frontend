import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { Smile, Meh, Frown, Heart, Calendar as CalendarIcon } from 'lucide-react';
import Layout from '@/components/Layout';

interface MoodEntry {
  date: string;
  mood: number;
  note: string;
  timestamp: Date;
}

const moodEmojis = [
  { value: 1, emoji: '😢', label: 'Very Sad', color: 'text-red-500' },
  { value: 2, emoji: '😞', label: 'Sad', color: 'text-red-400' },
  { value: 3, emoji: '😐', label: 'Neutral', color: 'text-gray-500' },
  { value: 4, emoji: '🙂', label: 'Good', color: 'text-green-400' },
  { value: 5, emoji: '😊', label: 'Great', color: 'text-green-500' },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    // Load mood history from localStorage
    const saved = localStorage.getItem('saathi-mood-history');
    if (saved) {
      setMoodHistory(JSON.parse(saved));
    }
  }, []);

  const saveMoodEntry = () => {
    if (!selectedMood) return;

    const entry: MoodEntry = {
      date: selectedDate.toISOString().split('T')[0],
      mood: selectedMood,
      note,
      timestamp: new Date(),
    };

    const updatedHistory = [...moodHistory.filter(h => h.date !== entry.date), entry];
    setMoodHistory(updatedHistory);
    localStorage.setItem('saathi-mood-history', JSON.stringify(updatedHistory));
    
    setSelectedMood(null);
    setNote('');
    alert('Mood entry saved! 🌟');
  };

  const getTodaysMood = () => {
    const today = new Date().toISOString().split('T')[0];
    return moodHistory.find(entry => entry.date === today);
  };

  const getWeeklyAverage = () => {
    const lastWeek = moodHistory.slice(-7);
    if (lastWeek.length === 0) return 0;
    return (lastWeek.reduce((sum, entry) => sum + entry.mood, 0) / lastWeek.length).toFixed(1);
  };

  const todaysMood = getTodaysMood();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Mood Tracker</h2>
          <p className="text-gray-600">Track your daily emotions and reflect on your journey</p>
        </div>

        {/* Today's Mood */}
        <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              How are you feeling today?
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todaysMood ? (
              <div className="text-center space-y-2">
                <div className="text-4xl">
                  {moodEmojis.find(m => m.value === todaysMood.mood)?.emoji}
                </div>
                <p className="text-lg font-medium">
                  {moodEmojis.find(m => m.value === todaysMood.mood)?.label}
                </p>
                {todaysMood.note && (
                  <p className="text-sm text-gray-600 italic">"{todaysMood.note}"</p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-5 gap-2">
                  {moodEmojis.map((mood) => (
                    <Button
                      key={mood.value}
                      variant={selectedMood === mood.value ? "default" : "outline"}
                      className={`h-16 flex flex-col gap-1 ${
                        selectedMood === mood.value ? 'bg-blue-500 hover:bg-blue-600' : ''
                      }`}
                      onClick={() => setSelectedMood(mood.value)}
                    >
                      <span className="text-2xl">{mood.emoji}</span>
                      <span className="text-xs">{mood.label}</span>
                    </Button>
                  ))}
                </div>
                
                <Textarea
                  placeholder="How was your day? (optional)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-[80px]"
                />
                
                <Button
                  onClick={saveMoodEntry}
                  disabled={!selectedMood}
                  className="w-full bg-blue-500 hover:bg-blue-600"
                >
                  Save Today's Mood
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weekly Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Weekly Average</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {getWeeklyAverage()}/5
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Entries This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {moodHistory.slice(-7).length}/7
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mood History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-blue-500" />
              Recent Entries
            </CardTitle>
          </CardHeader>
          <CardContent>
            {moodHistory.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No mood entries yet. Start tracking your daily emotions!
              </p>
            ) : (
              <div className="space-y-3">
                {moodHistory.slice(-10).reverse().map((entry, index) => {
                  const mood = moodEmojis.find(m => m.value === entry.mood);
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{mood?.emoji}</span>
                        <div>
                          <p className="font-medium">{mood?.label}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(entry.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      {entry.note && (
                        <Badge variant="outline" className="max-w-[150px] truncate">
                          {entry.note}
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}