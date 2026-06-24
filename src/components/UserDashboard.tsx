import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  Clock, 
  BarChart3, 
  Award, 
  ChevronRight, 
  Search,
  LayoutDashboard,
  FileText,
  User,
  Settings,
  History
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLocalStorage } from "@/hooks/use-storage";

interface InterviewSession {
  id: string;
  role: string;
  date: string;
  status: 'completed' | 'in-progress';
  questions: {
    id: number;
    text: string;
    answer: string;
    feedback: string;
    score: number;
  }[];
}

export default function UserDashboard() {
  const [sessions] = useLocalStorage<InterviewSession[]>('interview-sessions', []);

  const stats = {
    total: sessions.length,
    completed: sessions.filter(s => s.status === 'completed').length,
    avgScore: sessions.length > 0 
      ? Math.round(sessions.reduce((acc, s) => acc + (s.questions.reduce((a, q) => a + q.score, 0) / s.questions.length), 0) / sessions.length)
      : 0
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Here's an overview of your interview preparation progress.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-full px-6">
            <Search className="h-4 w-4 mr-2" /> Search
          </Button>
          <Link to="/interview">
            <Button className="rounded-full px-6 shadow-md shadow-primary/10">
              Start New Session
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Sessions", value: stats.total, icon: History, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Average Score", value: `${stats.avgScore}%`, icon: Award, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Hours Practiced", value: Math.ceil(stats.total * 0.5), icon: Clock, color: "text-emerald-500", bg: "bg-emerald-500/10" }
        ].map((stat, i) => (
          <Card key={i} className="border-none bg-card/40 backdrop-blur-md shadow-sm">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className={`h-12 w-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed: Recent Sessions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Recent Interviews
            </h2>
            <Button variant="link" className="text-primary h-auto p-0">View all</Button>
          </div>

          {sessions.length === 0 ? (
            <Card className="border-dashed border-2 bg-transparent">
              <CardContent className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-medium text-lg">No sessions yet</h3>
                  <p className="text-muted-foreground max-w-xs">Complete your first mock interview to see your progress and AI feedback here.</p>
                </div>
                <Link to="/interview">
                  <Button className="rounded-full mt-4">Start Interview</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <Card key={session.id} className="group hover:border-primary/30 transition-all cursor-pointer bg-card/40 backdrop-blur-md border-border/50">
                  <CardContent className="p-0">
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          {session.role.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold group-hover:text-primary transition-colors">{session.role}</h4>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(session.date).toLocaleDateString()}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 20 mins</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="hidden md:block text-right">
                          <p className="text-xs text-muted-foreground mb-1">Score</p>
                          <p className="font-bold text-lg">{Math.round(session.questions.reduce((a, q) => a + q.score, 0) / session.questions.length)}%</p>
                        </div>
                        <Badge variant="outline" className="bg-green-500/5 text-green-600 border-green-500/20 px-3">
                          {session.status}
                        </Badge>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Column: Performance & Tips */}
        <div className="space-y-6">
          <Card className="bg-slate-900 border-none text-white shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg">Overall Performance</CardTitle>
              <CardDescription className="text-slate-400">Based on your last 5 sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: "Confidence", value: 85, color: "bg-blue-400" },
                { label: "Technical Accuracy", value: 72, color: "bg-purple-400" },
                { label: "Clarity", value: 90, color: "bg-emerald-400" },
                { label: "Body Language", value: 65, color: "bg-amber-400" }
              ].map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>{skill.label}</span>
                    <span className="font-bold">{skill.value}%</span>
                  </div>
                  <Progress value={skill.value} className="h-1.5 bg-slate-800" />
                </div>
              ))}
              <Button variant="secondary" className="w-full rounded-full mt-4 text-xs font-semibold">
                Detailed Analysis
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/40 backdrop-blur-md border-border/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <LayoutDashboard className="h-5 w-5 text-primary" /> Daily Tip
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground italic">
                "When answering behavioral questions, focus on the impact of your actions. Numbers and metrics speak louder than generic descriptions."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
