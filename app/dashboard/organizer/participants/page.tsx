"use client";
import {useState} from "react";
import {Input} from "@/components/ui/input";
import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";

const mockParticipants = [
  {
    id: 1,
    name: "Alice Johnson",
    event: "AI Innovation Challenge",
    email: "alice@email.com",
  },
  {
    id: 2,
    name: "Bob Smith",
    event: "Web3 Developer Summit",
    email: "bob@email.com",
  },
  {
    id: 3,
    name: "Charlie Lee",
    event: "Mobile App Championship",
    email: "charlie@email.com",
  },
];

export default function OrganizerParticipantsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockParticipants.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.event.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Participants
      </h1>
      <Input
        placeholder="Search by name or event..."
        className="mb-6 max-w-md"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <CardTitle className="text-lg">{p.name}</CardTitle>
              <div className="text-sm text-gray-500">{p.email}</div>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Event: <span className="font-medium">{p.event}</span>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-12">
            No participants found.
          </div>
        )}
      </div>
    </div>
  );
}
