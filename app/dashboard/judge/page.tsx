'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Trophy, Star, FileText, Clock, Users, Eye, CheckCircle, AlertCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function JudgeDashboard() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const assignedEvents = [
    {
      id: 1,
      title: 'AI Innovation Challenge',
      organizer: 'TechCorp',
      status: 'active',
      submissions: 45,
      reviewed: 12,
      deadline: '2025-02-20'
    },
    {
      id: 2,
      title: 'Sustainable Future Hack',
      organizer: 'GreenTech Inc',
      status: 'pending',
      submissions: 23,
      reviewed: 0,
      deadline: '2025-02-25'
    }
  ];

  const projectsToReview = [
    {
      id: 1,
      title: 'Smart City Traffic Optimizer',
      team: 'Urban Innovators',
      members: 4,
      submitted: '2025-01-20',
      status: 'pending',
      category: 'AI/ML',
      description: 'An AI-powered system to optimize traffic flow in urban areas using real-time data analysis.',
      techStack: ['Python', 'TensorFlow', 'React', 'Node.js'],
      githubUrl: 'https://github.com/team/project',
      demoUrl: 'https://demo.project.com'
    },
    {
      id: 2,
      title: 'EcoTrack: Carbon Footprint Monitor',
      team: 'Green Coders',
      members: 3,
      submitted: '2025-01-21',
      status: 'reviewed',
      category: 'Sustainability',
      description: 'Mobile app that helps users track and reduce their carbon footprint through gamification.',
      techStack: ['React Native', 'Firebase', 'Chart.js'],
      githubUrl: 'https://github.com/team/ecotrack',
      demoUrl: 'https://ecotrack.app',
      score: 8.5
    },
    {
      id: 3,
      title: 'DeFi Portfolio Manager',
      team: 'Crypto Wizards',
      members: 5,
      submitted: '2025-01-22',
      status: 'pending',
      category: 'Blockchain',
      description: 'Decentralized portfolio management tool with automated rebalancing and yield optimization.',
      techStack: ['Solidity', 'Web3.js', 'React', 'Hardhat'],
      githubUrl: 'https://github.com/team/defi-manager',
      demoUrl: 'https://defi-manager.eth'
    }
  ];

  const judgingCriteria = [
    { name: 'Innovation', weight: 25, description: 'Novelty and creativity of the solution' },
    { name: 'Technical Implementation', weight: 25, description: 'Code quality and technical execution' },
    { name: 'User Experience', weight: 20, description: 'Usability and design quality' },
    { name: 'Business Viability', weight: 15, description: 'Market potential and feasibility' },
    { name: 'Presentation', weight: 15, description: 'Quality of demo and pitch' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'reviewed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'AI/ML': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Sustainability': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Blockchain': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <DashboardLayout role="judge" userName="Dr. Maria Garcia">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Judging Dashboard ⚖️
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Evaluate innovative projects and provide meaningful feedback
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-blue-100">Events Assigned</CardTitle>
              <div className="text-2xl font-bold">5</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-purple-100">Projects Reviewed</CardTitle>
              <div className="text-2xl font-bold">28</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-orange-100">Pending Reviews</CardTitle>
              <div className="text-2xl font-bold">12</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-green-100">Avg. Score Given</CardTitle>
              <div className="text-2xl font-bold">7.8</div>
            </CardHeader>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="review" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="review">Projects to Review</TabsTrigger>
            <TabsTrigger value="events">My Events</TabsTrigger>
            <TabsTrigger value="criteria">Judging Criteria</TabsTrigger>
          </TabsList>
          
          <TabsContent value="review" className="space-y-6 mt-6">
            <div className="grid gap-6">
              {projectsToReview.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                          {project.title}
                          {project.status === 'reviewed' && (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                          {project.status === 'pending' && (
                            <AlertCircle className="h-5 w-5 text-yellow-500" />
                          )}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-1">
                          <span>Team: {project.team}</span>
                          <span>•</span>
                          <span>{project.members} members</span>
                          <span>•</span>
                          <span>Submitted: {project.submitted}</span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getCategoryColor(project.category)}>
                          {project.category}
                        </Badge>
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-300">
                      {project.description}
                    </p>
                    <div>
                      <Label className="text-sm font-medium">Tech Stack:</Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {project.techStack.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Demo
                        </Button>
                        <Button variant="outline" size="sm">
                          <FileText className="mr-2 h-4 w-4" />
                          GitHub
                        </Button>
                      </div>
                      {project.status === 'pending' ? (
                        <Button onClick={() => setSelectedProject(project.id)}>
                          Start Review
                        </Button>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="font-semibold">Score: {project.score}/10</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Review Modal/Form - Simple inline form for demonstration */}
            {selectedProject && (
              <Card className="border-2 border-blue-500">
                <CardHeader>
                  <CardTitle>Review Project</CardTitle>
                  <CardDescription>
                    Provide your evaluation and feedback for this project
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {judgingCriteria.map((criteria) => (
                    <div key={criteria.name} className="space-y-2">
                      <div className="flex justify-between">
                        <Label>{criteria.name} ({criteria.weight}%)</Label>
                        <span className="text-sm text-gray-500">Score: /10</span>
                      </div>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select score" />
                        </SelectTrigger>
                        <SelectContent>
                          {[...Array(11)].map((_, i) => (
                            <SelectItem key={i} value={i.toString()}>
                              {i}/10 - {i <= 3 ? 'Poor' : i <= 6 ? 'Average' : i <= 8 ? 'Good' : 'Excellent'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-gray-500">{criteria.description}</p>
                    </div>
                  ))}
                  
                  <div className="space-y-2">
                    <Label>Feedback & Comments</Label>
                    <Textarea
                      placeholder="Provide detailed feedback for the team..."
                      rows={4}
                    />
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setSelectedProject(null)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setSelectedProject(null)}>
                      Submit Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="events" className="space-y-6 mt-6">
            <div className="grid gap-6">
              {assignedEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        <CardDescription>Organized by {event.organizer}</CardDescription>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{event.submissions}</div>
                        <div className="text-sm text-gray-500">Total Submissions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{event.reviewed}</div>
                        <div className="text-sm text-gray-500">Reviewed</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {event.submissions - event.reviewed}
                        </div>
                        <div className="text-sm text-gray-500">Pending</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">Deadline: {event.deadline}</span>
                      </div>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" 
                          style={{ width: `${(event.reviewed / event.submissions) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="criteria" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Standard Judging Criteria</CardTitle>
                <CardDescription>
                  Understanding the evaluation framework used across hackathons
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {judgingCriteria.map((criteria) => (
                    <div key={criteria.name} className="border-l-4 border-blue-500 pl-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold">{criteria.name}</h3>
                        <Badge variant="outline">{criteria.weight}% weight</Badge>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">{criteria.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}