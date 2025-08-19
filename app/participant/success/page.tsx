"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function RegistrationSuccessPage() {
  return (
    <DashboardLayout role="participant" userName="Alex Johnson">
      <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto bg-green-100 dark:bg-green-900 rounded-full p-4">
              <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="mt-6 text-2xl font-bold">Registration Successful!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Your team has been successfully registered for the hackathon. Good luck!
            </p>
            <Link href="/participant">
              <Button className="w-full">Back to Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
