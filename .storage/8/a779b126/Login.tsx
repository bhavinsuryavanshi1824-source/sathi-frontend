import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Heart, Shield, Users } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleAnonymousLogin = () => {
    navigate('/chat');
  };

  const handleEmailLogin = () => {
    if (email) {
      navigate('/chat');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Saathi
            </h1>
            <p className="text-lg text-gray-600 mt-2">Your Mind's True Companion</p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-2">
            <Shield className="w-6 h-6 text-blue-500 mx-auto" />
            <p className="text-xs text-gray-600">Safe & Private</p>
          </div>
          <div className="space-y-2">
            <Heart className="w-6 h-6 text-green-500 mx-auto" />
            <p className="text-xs text-gray-600">AI Companion</p>
          </div>
          <div className="space-y-2">
            <Users className="w-6 h-6 text-blue-500 mx-auto" />
            <p className="text-xs text-gray-600">Expert Support</p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Welcome Back</CardTitle>
            <CardDescription>
              Choose how you'd like to continue your wellness journey
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Anonymous Login */}
            <Button 
              onClick={handleAnonymousLogin}
              className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
              size="lg"
            >
              Start Talking Anonymously
            </Button>

            <div className="relative">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-500">
                or
              </span>
            </div>

            {/* Email Login */}
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-gray-200 focus:border-blue-400"
              />
              <Button 
                onClick={handleEmailLogin}
                variant="outline"
                className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
                size="lg"
              >
                Continue with Email
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}