"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Logo } from "@/components/common/logo";

export default function AdminLoginPage() {
  const [isDisabled, setIsDisabled] = useState(false);
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const router = useRouter();

  const handleLogin = () => {
    setIsDisabled(true);
    const success = true; // Replace with actual login logic
    if (success) {
      toast.success("Login Successful", {
        description: "Redirecting to the admin dashboard.",
      });
      router.push("/admin");
    } else {
      toast.error("Login Failed", {
        description: "Invalid email or password.",
      });
    }

    setIsDisabled(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Logo />
          <CardTitle className="font-headline text-2xl">Admin Login</CardTitle>
          <CardDescription>
            Enter your credentials to access the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
            />
          </div>
          <Button
            disabled={isDisabled}
            onClick={handleLogin}
            className="w-full"
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
