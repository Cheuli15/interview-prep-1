import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Mic, Video, Send, CheckCircle2, AlertCircle, Play, Square, RefreshCcw, ChevronRight } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-storage";
import * as Sonner from "sonner";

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

const MOCK_QUESTIONS = [
  "Tell me about yourself and your background.",
  "What is your greatest professional achievement?",
  "How do you handle conflict in a team setting?",
  "Where do you see yourself in five years?",
  "Why do you want to work for our company?"
];

export default function InterviewSimulation() {
  const [sessions, setSessions] = useLocalStorage<InterviewSession[]>('interview-sessions', []);
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentSession, setCurrentSession] = useState<InterviewSession | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startInterview = () => {
    const newSession: InterviewSession = {
      id: Math.random().toString(36).substr(2, 9),
      role: "Frontend Engineer",
      date: new Date().toISOString(),
      status: 'in-progress',
      questions: MOCK_QUESTIONS.map((q, i) => ({
        id: i,
        text: q,
        answer: "",
        feedback: "",
        score: 0
      }))
    };
    setCurrentSession(newSession);
    setIsStarted(true);
    setCurrentQuestionIndex(0);
    Sonner.toast.success("Interview started. Good luck!");
  };

  const handleNextQuestion = () => {
    if (!currentSession) return;

    setIsAnalyzing(true);
    
    // Simulate AI feedback generation
    setTimeout(() => {
      const updatedQuestions = [...currentSession.questions];
      updatedQuestions[currentQuestionIndex] = {
        ...updatedQuestions[currentQuestionIndex],
        answer: userAnswer,
        feedback: `Great answer! You covered the key points. Your tone was professional and your structure was clear. Consider adding more specific examples in the future.`,
        score: Math.floor(Math.random() * 20) + 80 // Random score between 80-100
      };

      const updatedSession = {
        ...currentSession,
        questions: updatedQuestions
      };

      setCurrentSession(updatedSession);
      setIsAnalyzing(false);
      setUserAnswer("");
      setTimer(0);
      setIsRecording(false);

      if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        finishInterview(updatedSession);
      }
    }, 1500);
  };

  const finishInterview = (session: InterviewSession) => {
    const finalSession: InterviewSession = {
      ...session,
      status: 'completed'
    };
    setSessions([...sessions, finalSession]);
    setIsStarted(false);
    setCurrentSession(null);
    Sonner.toast.success("Interview completed! View your feedback on the dashboard.");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isStarted) {
    return (
      <div className="max-w-4xl mx-auto p-8 flex flex-col items-center justify-center min-h-[80vh]">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="outline" className="px-4 py-1 text-primary border-primary/20 bg-primary/5">
            AI Interview Coach
          </Badge>
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Master your next interview.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience realistic interview simulations powered by AI. Get instant feedback on your performance and improve your communication skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
          {[
            { icon: Video, title: "Video Simulation", desc: "Realistic environment to practice your presence." },
            { icon: Mic, title: "Voice Analysis", desc: "Get feedback on your tone and clarity." },
            { icon: AlertCircle, title: "Smart Feedback", desc: "Actionable insights to refine your answers." }
          ].map((feature, i) => (
            <Card key={i} className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button size="lg" onClick={startInterview} className="px-12 py-6 text-lg rounded-full shadow-lg hover:shadow-primary/20 transition-all">
          Start Mock Interview <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    );
  }

  const currentQuestion = currentSession?.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / MOCK_QUESTIONS.length) * 100;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="px-3 py-1">
            Question {currentQuestionIndex + 1} of {MOCK_QUESTIONS.length}
          </Badge>
          <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <RefreshCcw className="h-4 w-4" /> Realistic Mode Active
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-mono tabular-nums">{formatTime(timer)}</span>
          <div className={`h-3 w-3 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-muted'}`} />
        </div>
      </div>
      
      <Progress value={progress} className="h-2 mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: AI Interviewer */}
        <div className="space-y-6">
          <Card className="aspect-video relative overflow-hidden bg-black/5 border-none shadow-2xl ring-1 ring-border/50">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto border-4 border-primary/10 animate-pulse">
                    <div className="h-16 w-16 rounded-full bg-primary/40 flex items-center justify-center border-4 border-primary/20">
                      <div className="h-8 w-8 rounded-full bg-primary" />
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-green-500 border-4 border-slate-900 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-medium text-lg">AI Interviewer</h3>
                  <p className="text-primary/70 text-sm">Listening...</p>
                </div>
              </div>
            </div>
            
            {/* Overlay for captions */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white text-lg font-medium leading-relaxed">
                "{currentQuestion?.text}"
              </p>
            </div>
          </Card>

          <Card className="bg-card/40 backdrop-blur-md border-border/40">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Tips for this question</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p className="flex items-start gap-2">
                <span className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary mt-0.5">1</span>
                Use the STAR method (Situation, Task, Action, Result) for behavioral questions.
              </p>
              <p className="flex items-start gap-2">
                <span className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary mt-0.5">2</span>
                Be concise and focus on your specific contributions.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: User Response */}
        <div className="space-y-6 flex flex-col h-full">
          <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Mic className="h-5 w-5 text-primary" /> Your Response
              </h3>
              <div className="flex gap-2">
                <Button 
                  variant={isRecording ? "destructive" : "outline"} 
                  size="sm"
                  onClick={() => setIsRecording(!isRecording)}
                  className="rounded-full px-4"
                >
                  {isRecording ? <><Square className="h-4 w-4 mr-2" /> Stop</> : <><Play className="h-4 w-4 mr-2" /> Record</>}
                </Button>
              </div>
            </div>

            <Textarea 
              placeholder="Type your answer here or record it..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="min-h-[300px] text-lg p-6 bg-card/40 backdrop-blur-md border-border/40 focus-visible:ring-primary/20 resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button variant="ghost" className="rounded-full" disabled={isAnalyzing}>
              Skip
            </Button>
            <Button 
              onClick={handleNextQuestion} 
              disabled={!userAnswer || isAnalyzing}
              className="rounded-full px-8 shadow-md"
            >
              {isAnalyzing ? (
                <><RefreshCcw className="h-4 w-4 mr-2 animate-spin" /> Analyzing...</>
              ) : (
                <>Next Question <ChevronRight className="ml-2 h-4 w-4" /></>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
