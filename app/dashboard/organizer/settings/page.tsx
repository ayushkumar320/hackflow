"use client";
import {useState} from "react";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Card, CardHeader, CardTitle, CardContent} from "@/components/ui/card";

export default function OrganizerSettingsPage() {
  const [profile, setProfile] = useState({
    name: "Sarah Chen",
    email: "sarah@email.com",
    org: "HackFlow",
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({...profile, [e.target.name]: e.target.value});
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
        Settings
      </h1>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Organizer Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <Input
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input
                name="email"
                value={profile.email}
                onChange={handleChange}
                required
                type="email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Organization
              </label>
              <Input
                name="org"
                value={profile.org}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" className="mt-2">
              Save Changes
            </Button>
            {saved && (
              <div className="text-green-600 mt-2">Profile updated!</div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
