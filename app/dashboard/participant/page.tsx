'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Calendar, Users, Trophy, Search, Filter, Clock, MapPin, Star } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';

export default function ParticipantDashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const upcomingHackathons = [
    {
      id: 1,
      title: 'AI Innovation Challenge',
      organizer: 'TechCorp',
      date: '2025-02-15',
      duration: '48 hours',
      location: 'San Francisco, CA',
      participants: 156,
      maxParticipants: 200,
      prize: '$50,000',
      status: 'registration-open',
      tags: ['AI', 'Machine Learning', 'Innovation'],
      difficulty: 'Intermediate'
    },
    {
      id: 2,
      title: 'Sustainable Future Hack',
      organizer: 'GreenTech Inc',
      date: '2025-02-22',
      duration: '36 hours',
      location: 'Austin, TX',
      participants: 89,
      maxParticipants: 150,
      prize: '$25,000',
      status: 'registration-open',
      tags: ['Sustainability', 'Climate', 'IoT'],
      difficulty: 'Beginner'
    },
    {
      id: 3,
      title: 'Blockchain Revolution',
      organizer: 'CryptoFuture',
      date: '2025-03-01',
      duration: '72 hours',
      location: 'New York, NY',
      participants: 234,
      maxParticipants: 300,
      prize: '$100,000',
      status: 'registration-open',
      tags: ['Blockchain', 'Web3', 'DeFi'],
      difficulty: 'Advanced'
    }
  ];

  const myRegistrations = [
    {
      id: 1,
      title: 'FinTech Innovation Sprint',
      date: '2025-01-25',
      status: 'upcoming',
      teamName: 'Code Ninjas',
      teamMembers: 3
    },
    {
      id: 2,
      title: 'Healthcare Tech Challenge',
      date: '2025-01-15',
      status: 'completed',
      teamName: 'MedTech Warriors',
      teamMembers: 4,
      rank: 3,
      score: 87
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'in-progress': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <DashboardLayout role="participant" userName="Alex Johnson">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back, Alex! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Discover amazing hackathons and showcase your skills
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-blue-100">Events Participated</CardTitle>
              <div className="text-2xl font-bold">12</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-purple-100">Projects Submitted</CardTitle>
              <div className="text-2xl font-bold">8</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-orange-100">Awards Won</CardTitle>
              <div className="text-2xl font-bold">3</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-green-100">Team Connections</CardTitle>
              <div className="text-2xl font-bold">24</div>
            </CardHeader>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="discover" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="discover">Discover Events</TabsTrigger>
            <TabsTrigger value="my-events">My Events</TabsTrigger>
            <TabsTrigger value="teams">Teams</TabsTrigger>
          </TabsList>
          
          <TabsContent value="discover" className="space-y-6 mt-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search hackathons..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>

            {/* Hackathon Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingHackathons.map((hackathon) => (
                <Card key={hackathon.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{hackathon.title}</CardTitle>
                        <CardDescription className="text-sm text-gray-500">
                          by {hackathon.organizer}
                        </CardDescription>
                      </div>
                      <Badge className={getDifficultyColor(hackathon.difficulty)}>
                        {hackathon.difficulty}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {hackathon.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{hackathon.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>{hackathon.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{hackathon.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Trophy className="h-4 w-4 text-gray-400" />
                        <span>{hackathon.prize}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">
                          {hackathon.participants}/{hackathon.maxParticipants} participants
                        </span>
                      </div>
                      <Link href='/participant'>
                       <Button>Register Now</Button>
                      </Link>
                     
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="my-events" className="space-y-6 mt-6">
            <div className="grid gap-6">
              {myRegistrations.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription>{event.date}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">Team: {event.teamName}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{event.teamMembers} members</span>
                        </div>
                        {event.rank && (
                          <div className="flex items-center space-x-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm">Rank #{event.rank} (Score: {event.score})</span>
                          </div>
                        )}
                      </div>
                      <Button variant="outline">
                        {event.status === 'upcoming' ? 'View Details' : 'View Results'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="teams" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Find Teammates</CardTitle>
                <CardDescription>
                  Connect with other participants and form amazing teams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Team Formation Coming Soon</h3>
                  <p className="text-gray-500">
                    We are building an awesome team formation feature to help you connect with like-minded developers.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}