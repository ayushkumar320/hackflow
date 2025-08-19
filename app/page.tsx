'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';
import { UserPlus, Calendar, Trophy, Users, Zap, Code, Target } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [activeRole, setActiveRole] = useState<'participant' | 'organizer' | 'judge'>('participant');

  const features = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Event Management",
      description: "Create and manage hackathons with ease"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Team Formation",
      description: "Connect with teammates and form winning teams"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Project Submission",
      description: "Submit and showcase your innovative projects"
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Judging System",
      description: "Fair and transparent evaluation process"
    }
  ];

  const roleFeatures = {
    participant: [
      "Browse and join hackathons",
      "Form teams with other developers",
      "Submit projects and demos",
      "Track your participation history"
    ],
    organizer: [
      "Create and manage events",
      "Set up judging criteria",
      "Monitor participant activity",
      "Generate event reports"
    ],
    judge: [
      "Review submitted projects",
      "Score based on criteria",
      "Provide detailed feedback",
      "Access judging dashboard"
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              HackFlow
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link href="/auth">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            🚀 Next-Gen Hackathon Platform
          </Badge>
          <h2 className="text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Build the Future
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            The modern platform for hosting, participating, and judging hackathons. 
            Connect innovators, streamline events, and discover breakthrough solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth?role=organizer">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <UserPlus className="mr-2 h-5 w-5" />
                Host an Event
              </Button>
            </Link>
            <Link href="/auth?role=participant">
              <Button size="lg" variant="outline">
                <Code className="mr-2 h-5 w-5" />
                Join as Participant
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-white/50 dark:bg-gray-900/50">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Everything You Need</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="mx-auto p-4 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full w-fit text-blue-600 dark:text-blue-400">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role-Based Features */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Choose Your Role</h3>
          
          {/* Role Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-2 shadow-lg">
              {(['participant', 'organizer', 'judge'] as const).map((role) => (
                <Button
                  key={role}
                  variant={activeRole === role ? 'default' : 'ghost'}
                  onClick={() => setActiveRole(role)}
                  className="capitalize"
                >
                  {role === 'participant' && <Users className="mr-2 h-4 w-4" />}
                  {role === 'organizer' && <Calendar className="mr-2 h-4 w-4" />}
                  {role === 'judge' && <Trophy className="mr-2 h-4 w-4" />}
                  {role}
                </Button>
              ))}
            </div>
          </div>

          {/* Role Features */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl">
              <CardHeader className="text-center">
                <div className="mx-auto p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-fit text-white mb-4">
                  {activeRole === 'participant' && <Users className="h-8 w-8" />}
                  {activeRole === 'organizer' && <Calendar className="h-8 w-8" />}
                  {activeRole === 'judge' && <Trophy className="h-8 w-8" />}
                </div>
                <CardTitle className="text-2xl capitalize">{activeRole}</CardTitle>
                <CardDescription className="text-lg">
                  {activeRole === 'participant' && "Join hackathons and showcase your skills"}
                  {activeRole === 'organizer' && "Create and manage amazing hackathon events"}
                  {activeRole === 'judge' && "Evaluate projects and discover innovations"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {roleFeatures[activeRole].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="p-1 bg-green-100 dark:bg-green-900 rounded-full">
                        <Target className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 text-center">
                  <Link href={`/auth?role=${activeRole}`}>
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Get Started as {activeRole}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold">HackFlow</h3>
          </div>
          <p className="text-gray-400 mb-8">
            Empowering innovation through seamless hackathon experiences
          </p>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © 2025 HackFlow. Built with Next.js and modern web technologies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}