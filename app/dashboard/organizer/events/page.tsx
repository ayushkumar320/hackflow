"use client"
import {useState} from "react";
import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Plus, Eye, Edit, Trash2} from "lucide-react";

const initialEvents = [
  {
    id: 1,
    name: "AI Innovation Challenge",
    date: "2025-02-15",
    type: "Online",
    price: 0,
    duration: "48h",
  },
  {
    id: 2,
    name: "Web3 Developer Summit",
    date: "2025-03-10",
    type: "Offline",
    price: 20,
    duration: "24h",
  },
  {
    id: 3,
    name: "Mobile App Championship",
    date: "2025-01-10",
    type: "Hybrid",
    price: 10,
    duration: "72h",
  },
];

export default function OrganizerEventsPage() {
  const [events, setEvents] = useState(initialEvents);

  const handleDelete = (id: number) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          My Events
        </h1>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Create Event
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{event.name}</CardTitle>
              <div className="text-sm text-gray-500">
                {event.date} &middot; {event.type} &middot; ${event.price}{" "}
                &middot; {event.duration}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="outline">
                  <Eye className="h-4 w-4 mr-1" /> View
                </Button>
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(event.id)}
                >
                  <Trash2 className="h-4 w-4 mr-1" /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {events.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-12">
            No events found. Click "Create Event" to add one.
          </div>
        )}
      </div>
    </div>
  );
}
