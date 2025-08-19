"use client";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function ParticipantPage() {
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [techStack, setTechStack] = useState("");
  const [projectIdeas, setProjectIdeas] = useState("");
  const [githubRepo, setGithubRepo] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to a server
    console.log({
      teamName,
      teamSize,
      techStack,
      projectIdeas,
      githubRepo,
    });
    // Redirect to a success page or dashboard
    router.push("/participant/success");
  };

  return (
    <DashboardLayout role="participant" userName="Alex Johnson">
      <div className="space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Event Registration
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Register your team for the upcoming hackathon
            </p>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Team Information</CardTitle>
            <CardDescription>
              Fill out the form below to register your team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="teamName">Team Name</Label>
                <Input
                  id="teamName"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. The A-Team"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size</Label>
                <Input
                  id="teamSize"
                  type="number"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  placeholder="e.g. 4"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="techStack">Tech Stack</Label>
                <Input
                  id="techStack"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  placeholder="e.g. React, Node.js, PostgreSQL"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectIdeas">Project Ideas</Label>
                <Input
                  id="projectIdeas"
                  value={projectIdeas}
                  onChange={(e) => setProjectIdeas(e.target.value)}
                  placeholder="e.g. A platform for connecting mentors and mentees"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="githubRepo">GitHub Repo Link</Label>
                <Input
                  id="githubRepo"
                  value={githubRepo}
                  onChange={(e) => setGithubRepo(e.target.value)}
                  placeholder="e.g. https://github.com/your-team/your-repo"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Register Now
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
