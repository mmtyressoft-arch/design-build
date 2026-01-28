
import React, { useState, useCallback, useMemo } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Layout, 
  Users, 
  BrainCircuit, 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle,
  Database,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Activity
} from 'lucide-react';
import { SlideId, StudentResponse, StudentProfile, RiskLevel } from './types';
import { MOCK_STUDENTS } from './constants';
import { 
  TitleSlide, 
  ProblemSlide, 
  ResearchSlide, 
  ArchitectureSlide, 
  StudentAppDemo, 
  AIEngineDemo, 
  TeacherAppDemo, 
  HMDashboardDemo, 
  ImpactSlide, 
  ConclusionSlide 
} from './components/Slides';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [studentResponses, setStudentResponses] = useState<StudentResponse | null>(null);
  const [activeStudents, setActiveStudents] = useState<StudentProfile[]>(MOCK_STUDENTS);

  const totalSlides = 10;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const handleStudentSubmit = useCallback((response: StudentResponse) => {
    setStudentResponses(response);
    
    // Simulate AI score calculation for the demo student "You"
    const score = (
      (5 - response.academicInterest) * 10 +
      (5 - response.familySupport) * 15 +
      (5 - response.mentalWellbeing) * 20 +
      (5 - response.attendanceConsistency) * 30 +
      (5 - response.futureAspiration) * 25
    ) / 1.25;

    let risk: RiskLevel = 'Low';
    if (score > 70) risk = 'High';
    else if (score > 40) risk = 'Medium';

    const newStudent: StudentProfile = {
      id: 'demo-' + Date.now(),
      name: 'Demo Student (You)',
      grade: '10th Grade',
      attendance: response.attendanceConsistency * 20,
      score: Math.round(score),
      riskLevel: risk,
      intervention: risk === 'High' ? 'Urgent Counseling' : (risk === 'Medium' ? 'Peer Mentoring' : 'Monthly Check-in'),
      lastResponse: response
    };

    setActiveStudents(prev => [newStudent, ...prev]);
    nextSlide(); // Move to AI Engine slide automatically
  }, []);

  const renderSlide = () => {
    switch (currentSlide) {
      case SlideId.Title: return <TitleSlide />;
      case SlideId.Problem: return <ProblemSlide />;
      case SlideId.Research: return <ResearchSlide />;
      case SlideId.Architecture: return <ArchitectureSlide />;
      case SlideId.StudentApp: return <StudentAppDemo onSubmit={handleStudentSubmit} />;
      case SlideId.AIEngine: return <AIEngineDemo lastResponse={studentResponses} latestStudent={activeStudents[0]} />;
      case SlideId.TeacherApp: return <TeacherAppDemo students={activeStudents} />;
      case SlideId.HMDashboard: return <HMDashboardDemo students={activeStudents} />;
      case SlideId.Impact: return <ImpactSlide />;
      case SlideId.Conclusion: return <ConclusionSlide />;
      default: return <TitleSlide />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white text-slate-900 font-sans selection:bg-indigo-100">
      {/* Top Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 flex">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <div 
            key={i} 
            className={`h-full flex-1 transition-all duration-500 ${i <= currentSlide ? 'bg-indigo-600' : 'bg-transparent'}`}
          />
        ))}
      </div>

      {/* Main Slide Content Area */}
      <main className="flex-1 overflow-auto relative flex items-center justify-center p-4 md:p-8 lg:p-12">
        <div className="max-w-6xl w-full h-full flex flex-col items-center justify-center">
          {renderSlide()}
        </div>
      </main>

      {/* Persistent Navigation Controls */}
      <footer className="h-20 border-t border-slate-100 flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-sm z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <GraduationCap className="text-indigo-600 w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Phase</p>
            <p className="text-sm font-semibold text-slate-700">Screen {currentSlide + 1} of {totalSlides}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {currentSlide > 0 && (
            <button 
              onClick={prevSlide}
              className="group flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              <span className="font-medium">Back</span>
            </button>
          )}
          
          {currentSlide < totalSlides - 1 && (
            <button 
              onClick={nextSlide}
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
            >
              <span className="font-medium">Next Step</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default App;
