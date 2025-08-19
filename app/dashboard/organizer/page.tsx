"use client";

import {useState} from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {DashboardLayout} from "@/components/dashboard-layout";
import {
  Calendar,
  Users,
  Trophy,
  Plus,
  TrendingUp,
  Eye,
  Settings,
  BarChart3,
  Trash2,
} from "lucide-react";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function OrganizerDashboard() {
  // Move events to state for real-time updates
  const [myEvents, setMyEvents] = useState([
    {
      id: 1,
      title: "AI Innovation Challenge",
      status: "active",
      date: "2025-02-15",
      participants: 156,
      maxParticipants: 200,
      registrations: 134,
      submissions: 45,
      views: 2340,
      type: "Online",
      price: 0,
      duration: "48h",
    },
    {
      id: 2,
      title: "Web3 Developer Summit",
      status: "upcoming",
      date: "2025-03-10",
      participants: 89,
      maxParticipants: 150,
      registrations: 89,
      submissions: 0,
      views: 1250,
      type: "Offline",
      price: 20,
      duration: "24h",
    },
    {
      id: 3,
      title: "Mobile App Championship",
      status: "completed",
      date: "2025-01-10",
      participants: 200,
      maxParticipants: 200,
      registrations: 200,
      submissions: 67,
      views: 3150,
      type: "Hybrid",
      price: 10,
      duration: "72h",
    },
  ]);

  // Dialog open state and form state
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    date: "",
    maxParticipants: "",
    type: "",
    price: "",
    duration: "",
  });

  // Manage dialog state
  const [manageOpen, setManageOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // Add state for active tab
    const [activeTab, setActiveTab] = useState("events");
  const [participants, setParticipants] = useState([
    {
      id: 1,
      teamName: "The A-Team",
      teamSize: 4,
      techStack: "React, Node.js, PostgreSQL",
      projectIdeas: "A platform for connecting mentors and mentees",
      githubRepo: "https://github.com/a-team/project",
    },
    {
      id: 2,
      teamName: "Code Wizards",
      teamSize: 3,
      techStack: "Vue, Firebase, TailwindCSS",
      projectIdeas: "A real-time code collaboration tool",
      githubRepo: "https://github.com/codewizards/realtime-editor",
    },
    {
      id: 3,
      teamName: "Data Dynamos",
      teamSize: 5,
      techStack: "Python, Flask, Docker, Kubernetes",
      projectIdeas: "A predictive analytics dashboard for e-commerce",
      githubRepo: "https://github.com/datadynamos/ecommerce-analytics",
    },
  ]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({...form, [e.target.id]: e.target.value});
  };

  // Handle select changes
  const handleSelectChange = (field: string, value: string) => {
    setForm({...form, [field]: value});
  };

  // Handle form submit
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.date ||
      !form.maxParticipants ||
      !form.type ||
      !form.price ||
      !form.duration
    )
      return;

    setMyEvents([
      {
        id: Date.now(),
        title: form.name,
        status: "upcoming",
        date: form.date,
        participants: 0,
        maxParticipants: Number(form.maxParticipants),
        registrations: 0,
        submissions: 0,
        views: 0,
        type: form.type,
        price: Number(form.price),
        duration: form.duration,
      },
      ...myEvents,
    ]);
    setForm({
      name: "",
      date: "",
      maxParticipants: "",
      type: "",
      price: "",
      duration: "",
    });
    setOpen(false);
  };

  // Handle delete event
  const handleDeleteEvent = (id: number) => {
    setMyEvents(myEvents.filter((e) => e.id !== id));
    setManageOpen(false);
  };

  // Handle open manage dialog
  const openManageDialog = (event: any) => {
    setSelectedEvent(event);
    setManageOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "upcoming":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <DashboardLayout role="organizer" userName="Sarah Chen">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Event Dashboard 🎯
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your hackathons and track participant engagement
            </p>
          </div>
          {/* Dialog with controlled open state */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                Create Event
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleCreateEvent}>
                <DialogHeader>
                  <DialogTitle>Create New Hackathon</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to create your new event.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Event Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="My Awesome Hackathon"
                      className="col-span-3"
                      value={form.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">
                      Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      className="col-span-3"
                      value={form.date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="maxParticipants" className="text-right">
                      Max Participants
                    </Label>
                    <Input
                      id="maxParticipants"
                      type="number"
                      placeholder="200"
                      className="col-span-3"
                      value={form.maxParticipants}
                      onChange={handleInputChange}
                      required
                      min={1}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                      Type
                    </Label>
                    <Select
                      value={form.type}
                      onValueChange={(value) =>
                        handleSelectChange("type", value)
                      }
                      required
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Online">Online</SelectItem>
                        <SelectItem value="Offline">Offline</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="price" className="text-right">
                      Price ($)
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      className="col-span-3"
                      value={form.price}
                      onChange={handleInputChange}
                      required
                      min={0}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="duration" className="text-right">
                      Duration (e.g. 48h)
                    </Label>
                    <Input
                      id="duration"
                      placeholder="48h"
                      className="col-span-3"
                      value={form.duration}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Create Event</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-blue-100">
                Total Events
              </CardTitle>
              <div className="text-2xl font-bold">{myEvents.length}</div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-purple-100">
                Total Participants
              </CardTitle>
              <div className="text-2xl font-bold">
                {myEvents
                  .reduce((sum, e) => sum + e.participants, 0)
                  .toLocaleString()}
              </div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-orange-100">
                Projects Submitted
              </CardTitle>
              <div className="text-2xl font-bold">
                {myEvents
                  .reduce((sum, e) => sum + e.submissions, 0)
                  .toLocaleString()}
              </div>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-green-100">
                Success Rate
              </CardTitle>
              <div className="text-2xl font-bold">
                {myEvents.length > 0
                  ? Math.round(
                      (myEvents.reduce((sum, e) => sum + e.submissions, 0) /
                        (myEvents.reduce((sum, e) => sum + e.participants, 0) ||
                          1)) *
                        100
                    ) + "%"
                  : "0%"}
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="events">My Events</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="participants">Participants</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-6 mt-6">
            <div className="grid gap-6">
              {myEvents.map((event) => (
                <Card
                  key={event.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        <CardDescription>
                          {event.date} &middot; {event.type} &middot; $
                          {event.price} &middot; {event.duration}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {event.participants}
                        </div>
                        <div className="text-sm text-gray-500">
                          Participants
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {event.registrations}
                        </div>
                        <div className="text-sm text-gray-500">
                          Registrations
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {event.submissions}
                        </div>
                        <div className="text-sm text-gray-500">Submissions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {event.views}
                        </div>
                        <div className="text-sm text-gray-500">Views</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-4">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                          style={{
                            width: `${
                              (event.participants / event.maxParticipants) * 100
                            }%`,
                          }}
                        ></div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                        <Dialog
                          open={manageOpen && selectedEvent?.id === event.id}
                          onOpenChange={setManageOpen}
                        >
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openManageDialog(event)}
                            >
                              <Settings className="mr-2 h-4 w-4" />
                              Manage
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Manage Hackathon</DialogTitle>
                              <DialogDescription>
                                You can delete this hackathon or view its
                                details.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="mb-4">
                              <div className="font-semibold">{event.title}</div>
                              <div className="text-sm text-gray-500">
                                {event.date} &middot; {event.type} &middot; $
                                {event.price} &middot; {event.duration}
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <Button
                                variant="destructive"
                                onClick={() => handleDeleteEvent(event.id)}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setManageOpen(false)}
                              >
                                Close
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Event Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Registration Rate</span>
                      <span className="font-semibold text-green-600">
                        ↗ 12%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Submission Rate</span>
                      <span className="font-semibold text-blue-600">↗ 8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Engagement Score</span>
                      <span className="font-semibold text-purple-600">
                        ↗ 15%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5" />
                    Participant Demographics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Students (45%)</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{width: "45%"}}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Professionals (35%)</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{width: "35%"}}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Freelancers (20%)</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-orange-600 h-2 rounded-full"
                          style={{width: "20%"}}
                        ></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="participants" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Participant Management</CardTitle>
                <CardDescription>
                  View and manage participants across all your events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">
                    Participant Management
                  </h3>
                  <p className="text-gray-500">
                    Advanced participant management tools are coming soon.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Settings</CardTitle>
                <CardDescription>
                  Manage your organization profile and event defaults
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Settings Panel</h3>
                  <p className="text-gray-500">
                    Organization settings and configuration options coming soon.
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
