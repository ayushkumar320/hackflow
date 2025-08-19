import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";
import {Trophy, Users, Calendar, BarChart3} from "lucide-react";

const mockStats = {
  totalEvents: 3,
  totalParticipants: 445,
  totalSubmissions: 112,
  totalViews: 6740,
};

export default function OrganizerDashboardHome() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Organizer Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-medium text-blue-100">
              <Calendar className="h-5 w-5" />
              Total Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalEvents}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-medium text-purple-100">
              <Users className="h-5 w-5" />
              Total Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.totalParticipants}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-medium text-orange-100">
              <Trophy className="h-5 w-5" />
              Projects Submitted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.totalSubmissions}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-medium text-green-100">
              <BarChart3 className="h-5 w-5" />
              Total Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalViews}</div>
          </CardContent>
        </Card>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-2">Welcome back, Organizer!</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-2">
          Here you can get a quick overview of your hackathons, participants,
          and performance. Use the sidebar to manage events, view analytics, and
          more.
        </p>
      </div>
    </div>
  );
}
