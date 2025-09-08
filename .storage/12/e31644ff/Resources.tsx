import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Play, Download, FileText, Clock, Volume2 } from 'lucide-react';
import Layout from '@/components/Layout';
import { resources } from '@/data/mockData';

export default function Resources() {
  const [activeTab, setActiveTab] = useState('videos');

  return (
    <Layout>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wellness Resources</h2>
          <p className="text-gray-600">Explore our curated collection of mental health resources</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
            <TabsTrigger value="guides">Guides</TabsTrigger>
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos" className="space-y-4">
            {resources.videos.map((video) => (
              <Card key={video.id} className="overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                      <Play className="w-12 h-12 text-blue-500" />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <CardHeader>
                      <CardTitle className="text-lg">{video.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {video.duration}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="bg-blue-500 hover:bg-blue-600">
                        <Play className="w-4 h-4 mr-2" />
                        Watch Now
                      </Button>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Audio Tab */}
          <TabsContent value="audio" className="space-y-4">
            {resources.audio.map((audio) => (
              <Card key={audio.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-green-500" />
                    {audio.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {audio.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button className="bg-green-500 hover:bg-green-600">
                      <Play className="w-4 h-4 mr-2" />
                      Play
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Guides Tab */}
          <TabsContent value="guides" className="space-y-4">
            {resources.guides.map((guide) => (
              <Card key={guide.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-500" />
                    {guide.title}
                  </CardTitle>
                  <CardDescription>
                    {guide.pages} pages • PDF format
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      Self-Help Guide
                    </Badge>
                    <div className="flex gap-2">
                      <Button variant="outline">
                        Preview
                      </Button>
                      <Button className="bg-blue-500 hover:bg-blue-600">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}