import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import Layout from '@/components/Layout';

interface MeditationSession {
  duration: number;
  type: string;
  date: string;
  completed: boolean;
}

const meditationTypes = [
  { name: 'Breathing', duration: 5, color: 'bg-blue-500', description: 'Focus on your breath' },
  { name: 'Body Scan', duration: 10, color: 'bg-green-500', description: 'Relax each part of your body' },
  { name: 'Mindfulness', duration: 15, color: 'bg-purple-500', description: 'Present moment awareness' },
  { name: 'Loving Kindness', duration: 20, color: 'bg-pink-500', description: 'Send love to yourself and others' },
];

export default function MeditationTimer() {
  const [selectedType, setSelectedType] = useState(meditationTypes[0]);
  const [timeLeft, setTimeLeft] = useState(selectedType.duration * 60);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [sessions, setSessions] = useState<MeditationSession[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Load meditation history
    const saved = localStorage.getItem('saathi-meditation-sessions');
    if (saved) {
      setSessions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            setIsActive(false);
            setIsCompleted(true);
            if (soundEnabled) {
              // Play completion sound (mock)
              console.log('🔔 Meditation completed!');
            }
            saveSession(true);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft, soundEnabled]);

  const saveSession = (completed: boolean) => {
    const session: MeditationSession = {
      duration: selectedType.duration,
      type: selectedType.name,
      date: new Date().toISOString(),
      completed,
    };

    const updatedSessions = [...sessions, session];
    setSessions(updatedSessions);
    localStorage.setItem('saathi-meditation-sessions', JSON.stringify(updatedSessions));
  };

  const startTimer = () => {
    setIsActive(true);
    setIsCompleted(false);
  };

  const pauseTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsCompleted(false);
    setTimeLeft(selectedType.duration * 60);
  };

  const selectMeditationType = (type: typeof meditationTypes[0]) => {
    setSelectedType(type);
    setTimeLeft(type.duration * 60);
    setIsActive(false);
    setIsCompleted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const totalSeconds = selectedType.duration * 60;
    return ((totalSeconds - timeLeft) / totalSeconds) * 100;
  };

  const getTodaySessions = () => {
    const today = new Date().toISOString().split('T')[0];
    return sessions.filter(s => s.date.startsWith(today) && s.completed);
  };

  const getTotalMinutes = () => {
    return sessions.filter(s => s.completed).reduce((total, s) => total + s.duration, 0);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Meditation Timer</h2>
          <p className="text-gray-600">Find your inner peace with guided meditation</p>
        </div>

        {/* Timer Card */}
        <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">{selectedType.name} Meditation</CardTitle>
            <CardDescription>{selectedType.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress Circle */}
            <div className="relative w-48 h-48 mx-auto">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-gray-200"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - getProgress() / 100)}`}
                  className="text-blue-500 transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">
                    {formatTime(timeLeft)}
                  </div>
                  {isCompleted && (
                    <div className="text-green-600 font-medium">Complete! 🎉</div>
                  )}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4">
              <Button
                onClick={isActive ? pauseTimer : startTimer}
                size="lg"
                className={`${selectedType.color} hover:opacity-90 text-white`}
                disabled={timeLeft === 0 && isCompleted}
              >
                {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
              
              <Button
                onClick={resetTimer}
                size="lg"
                variant="outline"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
              
              <Button
                onClick={() => setSoundEnabled(!soundEnabled)}
                size="lg"
                variant="outline"
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meditation Types */}
        <Card>
          <CardHeader>
            <CardTitle>Choose Your Practice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {meditationTypes.map((type) => (
                <Button
                  key={type.name}
                  onClick={() => selectMeditationType(type)}
                  variant={selectedType.name === type.name ? "default" : "outline"}
                  className={`h-auto p-4 flex flex-col gap-2 ${
                    selectedType.name === type.name ? type.color : ''
                  }`}
                >
                  <span className="font-medium">{type.name}</span>
                  <span className="text-sm opacity-80">{type.duration} min</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Today's Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {getTodaySessions().length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Total Minutes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {getTotalMinutes()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {sessions.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No meditation sessions yet. Start your mindfulness journey!
              </p>
            ) : (
              <div className="space-y-2">
                {sessions.slice(-5).reverse().map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{session.type}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(session.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {session.duration} min
                      </Badge>
                      {session.completed && (
                        <Badge className="bg-green-500">
                          Completed
                        </Badge>
                      )}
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