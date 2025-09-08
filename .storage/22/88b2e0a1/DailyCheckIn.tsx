import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, Target, TrendingUp } from 'lucide-react';
import Layout from '@/components/Layout';

interface CheckInEntry {
  date: string;
  mood: number;
  sleep: number;
  exercise: boolean;
  meditation: boolean;
  socialConnection: boolean;
  gratitude: string;
  goals: string[];
  completedGoals: string[];
  reflection: string;
}

const dailyGoals = [
  'Drink 8 glasses of water',
  'Take a 10-minute walk',
  'Practice deep breathing',
  'Connect with a friend',
  'Write in journal',
  'Read for 15 minutes',
  'Limit social media',
  'Get sunlight',
];

export default function DailyCheckIn() {
  const [todaysEntry, setTodaysEntry] = useState<CheckInEntry | null>(null);
  const [checkInHistory, setCheckInHistory] = useState<CheckInEntry[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form state
  const [mood, setMood] = useState(5);
  const [sleep, setSleep] = useState(7);
  const [exercise, setExercise] = useState(false);
  const [meditation, setMeditation] = useState(false);
  const [socialConnection, setSocialConnection] = useState(false);
  const [gratitude, setGratitude] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [completedGoals, setCompletedGoals] = useState<string[]>([]);
  const [reflection, setReflection] = useState('');

  useEffect(() => {
    // Load check-in history
    const saved = localStorage.getItem('saathi-checkin-history');
    if (saved) {
      const history = JSON.parse(saved);
      setCheckInHistory(history);
      
      // Check if there's an entry for today
      const today = new Date().toISOString().split('T')[0];
      const todayEntry = history.find((entry: CheckInEntry) => entry.date === today);
      
      if (todayEntry) {
        setTodaysEntry(todayEntry);
        // Load today's data into form
        setMood(todayEntry.mood);
        setSleep(todayEntry.sleep);
        setExercise(todayEntry.exercise);
        setMeditation(todayEntry.meditation);
        setSocialConnection(todayEntry.socialConnection);
        setGratitude(todayEntry.gratitude);
        setSelectedGoals(todayEntry.goals);
        setCompletedGoals(todayEntry.completedGoals);
        setReflection(todayEntry.reflection);
      }
    }
  }, []);

  const saveCheckIn = () => {
    const today = new Date().toISOString().split('T')[0];
    
    const entry: CheckInEntry = {
      date: today,
      mood,
      sleep,
      exercise,
      meditation,
      socialConnection,
      gratitude,
      goals: selectedGoals,
      completedGoals,
      reflection,
    };

    const updatedHistory = checkInHistory.filter(h => h.date !== today);
    updatedHistory.push(entry);
    
    setCheckInHistory(updatedHistory);
    setTodaysEntry(entry);
    setIsEditing(false);
    localStorage.setItem('saathi-checkin-history', JSON.stringify(updatedHistory));
    
    alert('Daily check-in saved! 🌟');
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const toggleCompletedGoal = (goal: string) => {
    setCompletedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    );
  };

  const getWeeklyStats = () => {
    const lastWeek = checkInHistory.slice(-7);
    const avgMood = lastWeek.length > 0 
      ? (lastWeek.reduce((sum, entry) => sum + entry.mood, 0) / lastWeek.length).toFixed(1)
      : 0;
    const avgSleep = lastWeek.length > 0 
      ? (lastWeek.reduce((sum, entry) => sum + entry.sleep, 0) / lastWeek.length).toFixed(1)
      : 0;
    const streakDays = lastWeek.length;
    
    return { avgMood, avgSleep, streakDays };
  };

  const stats = getWeeklyStats();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Daily Check-In</h2>
          <p className="text-gray-600">Reflect on your day and set intentions</p>
        </div>

        {/* Today's Status */}
        {todaysEntry && !isEditing ? (
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Today's Check-In Complete
              </CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Mood: <Badge>{todaysEntry.mood}/10</Badge></div>
                <div>Sleep: <Badge>{todaysEntry.sleep}h</Badge></div>
                <div>Exercise: <Badge variant={todaysEntry.exercise ? "default" : "secondary"}>
                  {todaysEntry.exercise ? "Yes" : "No"}
                </Badge></div>
                <div>Meditation: <Badge variant={todaysEntry.meditation ? "default" : "secondary"}>
                  {todaysEntry.meditation ? "Yes" : "No"}
                </Badge></div>
              </div>
              
              {todaysEntry.gratitude && (
                <div>
                  <p className="text-sm font-medium mb-1">Gratitude:</p>
                  <p className="text-sm text-gray-600 italic">"{todaysEntry.gratitude}"</p>
                </div>
              )}
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm">Goals Progress:</p>
                  <Progress 
                    value={todaysEntry.goals.length > 0 ? (todaysEntry.completedGoals.length / todaysEntry.goals.length) * 100 : 0} 
                    className="w-32"
                  />
                </div>
                <Button 
                  onClick={() => setIsEditing(true)}
                  variant="outline"
                  size="sm"
                >
                  Edit Check-In
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Check-In Form */
          <Card>
            <CardHeader>
              <CardTitle>How was your day?</CardTitle>
              <CardDescription>Take a moment to reflect and plan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mood & Sleep */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Mood (1-10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={mood}
                    onChange={(e) => setMood(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-center text-2xl font-bold text-blue-600">{mood}</div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Sleep Hours</label>
                  <input
                    type="range"
                    min="0"
                    max="12"
                    value={sleep}
                    onChange={(e) => setSleep(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-center text-2xl font-bold text-green-600">{sleep}h</div>
                </div>
              </div>

              {/* Activities */}
              <div>
                <label className="text-sm font-medium mb-3 block">Today I did:</label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      checked={exercise} 
                      onCheckedChange={setExercise}
                    />
                    <label className="text-sm">Exercise or physical activity</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      checked={meditation} 
                      onCheckedChange={setMeditation}
                    />
                    <label className="text-sm">Meditation or mindfulness</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      checked={socialConnection} 
                      onCheckedChange={setSocialConnection}
                    />
                    <label className="text-sm">Connected with friends/family</label>
                  </div>
                </div>
              </div>

              {/* Daily Goals */}
              <div>
                <label className="text-sm font-medium mb-3 block">Today's Goals:</label>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {dailyGoals.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox 
                        checked={selectedGoals.includes(goal)}
                        onCheckedChange={() => toggleGoal(goal)}
                      />
                      <label className="text-sm">{goal}</label>
                    </div>
                  ))}
                </div>
                
                {selectedGoals.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Completed Goals:</p>
                    <div className="space-y-1">
                      {selectedGoals.map((goal) => (
                        <div key={goal} className="flex items-center space-x-2">
                          <Checkbox 
                            checked={completedGoals.includes(goal)}
                            onCheckedChange={() => toggleCompletedGoal(goal)}
                          />
                          <label className="text-sm">{goal}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Gratitude */}
              <div>
                <label className="text-sm font-medium mb-2 block">What are you grateful for today?</label>
                <Textarea
                  placeholder="I'm grateful for..."
                  value={gratitude}
                  onChange={(e) => setGratitude(e.target.value)}
                  className="min-h-[60px]"
                />
              </div>

              {/* Reflection */}
              <div>
                <label className="text-sm font-medium mb-2 block">Daily Reflection</label>
                <Textarea
                  placeholder="How did today go? What did you learn?"
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  className="min-h-[80px]"
                />
              </div>

              <Button 
                onClick={saveCheckIn}
                className="w-full bg-blue-500 hover:bg-blue-600"
              >
                Save Check-In
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Weekly Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Avg Mood
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {stats.avgMood}/10
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Avg Sleep</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.avgSleep}h
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {stats.streakDays} days
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Check-ins */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-500" />
              Recent Check-ins
            </CardTitle>
          </CardHeader>
          <CardContent>
            {checkInHistory.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No check-ins yet. Start your daily reflection journey!
              </p>
            ) : (
              <div className="space-y-3">
                {checkInHistory.slice(-5).reverse().map((entry, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500">
                        Mood: {entry.mood}/10 • Sleep: {entry.sleep}h
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {entry.exercise && <Badge variant="outline" className="text-xs">Exercise</Badge>}
                      {entry.meditation && <Badge variant="outline" className="text-xs">Meditation</Badge>}
                      {entry.socialConnection && <Badge variant="outline" className="text-xs">Social</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}