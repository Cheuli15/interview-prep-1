import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import UserDashboard from "@/components/UserDashboard";
import InterviewSimulation from "@/components/InterviewSimulation";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <Router>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background/50 backdrop-blur-md sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
          </header>
          <Routes>
            <Route path="/" element={<UserDashboard />} />
            <Route path="/interview" element={<InterviewSimulation />} />
            <Route path="/history" element={<UserDashboard />} />
          </Routes>
        </SidebarInset>
        <Toaster position="top-right" />
      </SidebarProvider>
    </Router>
  );
}
export default App;
