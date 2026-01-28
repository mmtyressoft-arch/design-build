
import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Heart, Smile, Calendar, Trophy, 
  AlertCircle, Shield, Target, Users, LayoutDashboard, 
  ChevronRight, Brain, ClipboardList, Database, Laptop,
  TrendingUp, CheckCircle2, Info, Activity, Search, ShieldCheck
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { QUESTIONNAIRE_QUESTIONS } from '../constants';
import { StudentResponse, StudentProfile, RiskLevel } from '../types';

// Helper for animations
const FadeIn: React.FC<{ children: React.ReactNode, delay?: string }> = ({ children, delay = '0ms' }) => (
  <div className="animate-slide-enter-active" style={{ animationDelay: delay }}>
    {children}
  </div>
);

// 1. Title Slide
export const TitleSlide: React.FC = () => (
  <div className="text-center space-y-8">
    <div className="inline-block p-4 bg-indigo-100 text-indigo-700 rounded-3xl mb-4 animate-bounce">
      <Brain className="w-12 h-12" />
    </div>
    <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
      AI-Based System to <br/>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
        Predict Girl Student Dropout
      </span>
    </h1>
    <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
      Empowering educators to intervene before it's too late using integrated academic and psychological insights.
    </p>
    <div className="flex justify-center gap-8 mt-12 opacity-60">
      <div className="flex items-center gap-2"><Database className="w-5 h-5" /> <span>Data Driven</span></div>
      <div className="flex items-center gap-2"><Shield className="w-5 h-5" /> <span>Student Centric</span></div>
      <div className="flex items-center gap-2"><Target className="w-5 h-5" /> <span>Proactive Action</span></div>
    </div>
  </div>
);

// 2. Problem Explanation
export const ProblemSlide: React.FC = () => (
  <div className="w-full grid md:grid-cols-2 gap-12 items-center">
    <div className="space-y-6">
      <h2 className="text-4xl font-bold text-slate-800">The Invisible Challenge</h2>
      <p className="text-lg text-slate-600">
        Many girl students drop out not due to academic failure, but because of a compounding mix of social, psychological, and financial factors.
      </p>
      <ul className="space-y-4">
        {[
          { icon: <AlertCircle className="text-red-500" />, title: "Sudden Dropouts", desc: "Interventions often happen after the student has already left." },
          { icon: <Smile className="text-orange-500" />, title: "Hidden Stress", desc: "Psychological burdens are rarely discussed or tracked." },
          { icon: <ClipboardList className="text-indigo-500" />, title: "Fragmented Data", desc: "Academics and well-being data exist in silos." }
        ].map((item, i) => (
          <li key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
            {item.icon}
            <div>
              <h4 className="font-bold">{item.title}</h4>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <div className="relative">
      <div className="w-full aspect-square bg-indigo-50 rounded-full flex items-center justify-center p-12">
        <div className="relative w-full h-full flex flex-col items-center justify-center text-center">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-indigo-100 animate-float">
             <div className="text-5xl font-bold text-indigo-600 mb-2">40%</div>
             <p className="text-slate-500 font-medium">Of dropouts could be prevented with early detection.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// 3. Research Understanding
export const ResearchSlide: React.FC = () => (
  <div className="w-full space-y-12">
    <div className="text-center space-y-4">
      <h2 className="text-4xl font-bold">Bridging the Research Gap</h2>
      <p className="text-slate-500 max-w-2xl mx-auto">Traditional systems only look at marks. We look at the student as a whole person.</p>
    </div>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100 space-y-4">
        <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
          <BookOpen className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-blue-900">Academic Indicators</h3>
        <p className="text-blue-800/70">Consistency in attendance, grades trend, and engagement in extracurricular activities.</p>
        <div className="flex gap-2 flex-wrap">
          <span className="px-3 py-1 bg-white text-blue-600 rounded-full text-xs font-bold border border-blue-200">Attendance</span>
          <span className="px-3 py-1 bg-white text-blue-600 rounded-full text-xs font-bold border border-blue-200">GPA Trends</span>
          <span className="px-3 py-1 bg-white text-blue-600 rounded-full text-xs font-bold border border-blue-200">Class Participation</span>
        </div>
      </div>
      <div className="p-8 rounded-3xl bg-purple-50 border border-purple-100 space-y-4">
        <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
          <Heart className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-purple-900">Psychological Factors</h3>
        <p className="text-purple-800/70">Sense of belonging, family support, future aspirations, and emotional stability.</p>
        <div className="flex gap-2 flex-wrap">
          <span className="px-3 py-1 bg-white text-purple-600 rounded-full text-xs font-bold border border-purple-200">Self-Efficacy</span>
          <span className="px-3 py-1 bg-white text-purple-600 rounded-full text-xs font-bold border border-purple-200">Social Support</span>
          <span className="px-3 py-1 bg-white text-purple-600 rounded-full text-xs font-bold border border-purple-200">Motivation</span>
        </div>
      </div>
    </div>
  </div>
);

// 4. Proposed System Architecture
export const ArchitectureSlide: React.FC = () => (
  <div className="w-full flex flex-col items-center">
    <h2 className="text-4xl font-bold mb-12">System Data Flow</h2>
    <div className="w-full max-w-4xl relative">
       {/* Flow Path */}
       <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          {[
            { icon: <Users />, label: "Student", color: "bg-indigo-500", desc: "Inputs via App" },
            { icon: <Brain />, label: "AI Engine", color: "bg-indigo-600", desc: "Analyzes Risk" },
            { icon: <LayoutDashboard />, label: "Teacher", color: "bg-emerald-500", desc: "Intervenes" },
            { icon: <Shield />, label: "HM/Admin", color: "bg-slate-800", desc: "Global Monitoring" }
          ].map((step, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center text-center group">
                <div className={`w-20 h-20 ${step.color} text-white rounded-2xl shadow-xl flex items-center justify-center transition-transform group-hover:scale-110 mb-4`}>
                  {React.cloneElement(step.icon as React.ReactElement, { className: "w-10 h-10" })}
                </div>
                <h4 className="font-bold text-lg">{step.label}</h4>
                <p className="text-sm text-slate-400 max-w-[120px]">{step.desc}</p>
              </div>
              {i < 3 && <div className="hidden md:block flex-1 h-0.5 bg-slate-200 relative">
                <div className="absolute right-0 -top-1.5"><ChevronRight className="text-slate-200" /></div>
              </div>}
            </React.Fragment>
          ))}
       </div>
    </div>
    <div className="mt-16 p-6 bg-slate-50 rounded-2xl border border-slate-200 max-w-xl text-center">
       <p className="text-slate-600 text-sm">
         <span className="font-bold text-indigo-600">Secure & Confidential:</span> The HM and Principal only see aggregate trends, while the Teacher sees actionable alerts to maintain student privacy.
       </p>
    </div>
  </div>
);

// 5. Student App Demo
export const StudentAppDemo: React.FC<{ onSubmit: (res: StudentResponse) => void }> = ({ onSubmit }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({
    academicInterest: 3, familySupport: 3, mentalWellbeing: 3, attendanceConsistency: 3, futureAspiration: 3
  });

  const handleSlider = (key: string, val: number) => {
    setAnswers(prev => ({ ...prev, [key]: val }));
  };

  const getEmoji = (val: number) => {
    if (val <= 1) return '😟';
    if (val <= 2) return '🙁';
    if (val <= 3) return '😐';
    if (val <= 4) return '🙂';
    return '😊';
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-12 items-center">
      <div className="flex-1 space-y-6">
        <h2 className="text-4xl font-bold">The Student Interface</h2>
        <p className="text-slate-500 text-lg">
          A weekly 2-minute "Check-in" that captures the student's current state. This gamified approach removes the stigma of "counseling" and builds a historical emotional profile.
        </p>
        <div className="p-4 bg-indigo-50 rounded-xl flex gap-3 items-start">
          <Info className="text-indigo-600 mt-1 shrink-0" />
          <p className="text-sm text-indigo-800">
            <strong>Interactive Demo:</strong> Try adjusting the sliders as a student who might be struggling, then click submit to see the AI analysis.
          </p>
        </div>
      </div>
      
      {/* Mobile Frame Mockup */}
      <div className="w-[320px] h-[640px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 relative overflow-hidden shrink-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20"></div>
        <div className="w-full h-full bg-white rounded-[2.2rem] overflow-y-auto flex flex-col pt-8 scrollbar-hide">
          {/* App Header */}
          <div className="px-6 py-4 flex justify-between items-center bg-indigo-600 text-white">
            <div className="space-y-0.5">
              <h4 className="text-xs opacity-70">Welcome back,</h4>
              <p className="font-bold">Ananya</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Smile className="w-5 h-5" />
            </div>
          </div>

          <div className="p-6 space-y-8 flex-1">
            <h3 className="font-bold text-slate-800">Weekly Check-in</h3>
            {QUESTIONNAIRE_QUESTIONS.map((q) => (
              <div key={q.id} className="space-y-3">
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-slate-700">{q.text}</p>
                  <span className="text-xl">{getEmoji(answers[q.id])}</span>
                </div>
                <input 
                  type="range" min="1" max="5" 
                  value={answers[q.id]}
                  onChange={(e) => handleSlider(q.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            ))}
          </div>

          <div className="p-6 bg-slate-50 mt-auto border-t">
            <button 
              onClick={() => onSubmit(answers as unknown as StudentResponse)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-all"
            >
              Submit Weekly Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. AI Engine Logic Simulation
export const AIEngineDemo: React.FC<{ lastResponse: StudentResponse | null, latestStudent: StudentProfile }> = ({ lastResponse, latestStudent }) => (
  <div className="w-full max-w-4xl space-y-8">
    <div className="text-center">
      <h2 className="text-4xl font-bold">Behind the AI Logic</h2>
      <p className="text-slate-500">Processing real-time input against historical benchmarks</p>
    </div>

    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Input Data</h4>
        <div className="space-y-3">
          {lastResponse ? Object.entries(lastResponse).map(([key, val]) => (
            <div key={key} className="flex justify-between items-center text-sm">
              <span className="capitalize text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</span>
              <span className="font-bold text-indigo-600">{val}/5</span>
            </div>
          )) : <div className="text-sm text-slate-300 italic">No input yet. Complete the Student App demo first.</div>}
        </div>
      </div>

      <div className="bg-indigo-600 p-6 rounded-3xl shadow-xl flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Brain className="w-24 h-24" />
        </div>
        <h4 className="text-xs font-bold opacity-70 uppercase tracking-widest mb-4">Risk Calculator</h4>
        <div className="text-6xl font-black mb-2">{latestStudent.score}%</div>
        <p className="text-sm font-medium opacity-80">Calculated Risk Score</p>
        <div className={`mt-6 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider
          ${latestStudent.riskLevel === 'High' ? 'bg-red-400' : latestStudent.riskLevel === 'Medium' ? 'bg-orange-400' : 'bg-emerald-400'}`}>
          {latestStudent.riskLevel} Risk
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Logic Flow</h4>
        <ul className="space-y-3 text-xs">
          <li className="flex gap-2"><div className="w-4 h-4 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">1</div> Weighting psychological factors</li>
          <li className="flex gap-2"><div className="w-4 h-4 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">2</div> Analyzing attendance variance</li>
          <li className="flex gap-2"><div className="w-4 h-4 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">3</div> Pattern matching with dropouts</li>
          <li className="flex gap-2"><div className="w-4 h-4 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">4</div> Generating intervention tag</li>
        </ul>
      </div>
    </div>
  </div>
);

// 7. Teacher App Demo
export const TeacherAppDemo: React.FC<{ students: StudentProfile[] }> = ({ students }) => {
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);

  return (
    <div className="w-full max-w-5xl space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Teacher's Alert Hub</h2>
          <p className="text-slate-500">Actionable insights without data overload.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-red-50 text-red-600 rounded-xl border border-red-100 text-xs font-bold">
            {students.filter(s => s.riskLevel === 'High').length} High Risk Alerts
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Student List */}
        <div className="md:col-span-2 bg-white rounded-3xl border overflow-hidden shadow-sm">
          <div className="p-4 bg-slate-50 border-b flex justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase">Student Name</span>
            <span className="text-xs font-bold text-slate-400 uppercase">Risk Level</span>
          </div>
          <div className="divide-y max-h-[400px] overflow-y-auto">
            {students.map((student) => (
              <div 
                key={student.id} 
                onClick={() => setSelectedStudent(student)}
                className={`p-4 flex justify-between items-center cursor-pointer transition-colors ${selectedStudent?.id === student.id ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
              >
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                     {student.name.charAt(0)}
                   </div>
                   <div>
                     <p className="font-bold text-slate-800">{student.name}</p>
                     <p className="text-xs text-slate-400">{student.grade}</p>
                   </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter
                  ${student.riskLevel === 'High' ? 'bg-red-100 text-red-700' : student.riskLevel === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {student.riskLevel}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Intervention Detail */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-6">
          {selectedStudent ? (
            <>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase">Selected Profile</h4>
                <p className="text-2xl font-bold">{selectedStudent.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                  <p className="text-[10px] opacity-60">Risk Score</p>
                  <p className="text-xl font-bold">{selectedStudent.score}%</p>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                  <p className="text-[10px] opacity-60">Attendance</p>
                  <p className="text-xl font-bold">{selectedStudent.attendance}%</p>
                </div>
              </div>
              <div className="space-y-3">
                 <h4 className="text-xs font-bold text-slate-400 uppercase">Suggested Intervention</h4>
                 <div className="p-4 bg-indigo-500/20 border border-indigo-500/30 rounded-2xl text-sm font-medium leading-relaxed">
                   {selectedStudent.intervention}
                 </div>
              </div>
              <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                Log Intervention
              </button>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <Activity className="w-12 h-12 mb-4" />
              <p className="text-sm">Select a student from the list to view interventions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 8. HM / Admin Dashboard
export const HMDashboardDemo: React.FC<{ students: StudentProfile[] }> = ({ students }) => {
  const riskStats = useMemo(() => {
    const low = students.filter(s => s.riskLevel === 'Low').length;
    const med = students.filter(s => s.riskLevel === 'Medium').length;
    const high = students.filter(s => s.riskLevel === 'High').length;
    return [
      { name: 'Low Risk', value: low, color: '#10b981' },
      { name: 'Medium Risk', value: med, color: '#f59e0b' },
      { name: 'High Risk', value: high, color: '#ef4444' }
    ];
  }, [students]);

  const classTrends = [
    { name: 'Grade 9', risk: 45, attendance: 88 },
    { name: 'Grade 10', risk: 62, attendance: 75 },
    { name: 'Grade 11', risk: 38, attendance: 92 },
    { name: 'Grade 12', risk: 25, attendance: 95 }
  ];

  return (
    <div className="w-full max-w-6xl space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">Principal Monitoring Dashboard</h2>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-md shadow-indigo-100">Generate Monthly Report</button>
          <button className="px-4 py-2 bg-white border rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">Filter: All Grades</button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border md:col-span-1 flex flex-col items-center">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-4">Risk Distribution</h4>
          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskStats} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
                  {riskStats.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {riskStats.map(r => (
              <div key={r.name} className="flex items-center gap-1.5 text-[10px] font-bold">
                <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
                <span>{r.name} ({r.value})</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border md:col-span-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-4">Average Risk vs. Attendance by Grade</h4>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis hide />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="risk" fill="#ef4444" radius={[6, 6, 0, 0]} name="Risk Intensity" barSize={32} />
                <Bar dataKey="attendance" fill="#cbd5e1" radius={[6, 6, 0, 0]} name="Avg Attendance" barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// 9. Impact & Benefits
export const ImpactSlide: React.FC = () => (
  <div className="w-full text-center space-y-16">
    <div className="space-y-4">
      <h2 className="text-4xl font-bold">Social Impact & Empowerment</h2>
      <p className="text-slate-500 max-w-2xl mx-auto">Ensuring every girl student has the support system she needs to graduate and thrive.</p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        { val: "25%", label: "Expected Dropout Reduction", desc: "By catching stressors before they turn into departures." },
        { val: "100%", label: "Confidential Support", desc: "Building trust through safe digital psychological reporting." },
        { val: "24/7", label: "Real-time Monitoring", desc: "Educators stay connected even when students are home." }
      ].map((stat, i) => (
        <div key={i} className="bg-white p-10 rounded-3xl border hover:shadow-xl transition-shadow space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-20 h-20 text-indigo-600" />
          </div>
          <div className="text-5xl font-black text-indigo-600">{stat.val}</div>
          <div className="font-bold text-slate-800">{stat.label}</div>
          <p className="text-sm text-slate-400 leading-relaxed">{stat.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

// 10. Conclusion & Ethics
export const ConclusionSlide: React.FC = () => (
  <div className="w-full max-w-4xl flex flex-col items-center text-center space-y-12">
    <div className="w-20 h-20 bg-emerald-500 text-white rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-100 animate-pulse">
      <ShieldCheck className="w-12 h-12" />
    </div>
    
    <div className="space-y-6">
      <h2 className="text-5xl font-bold">Ethical AI for Future Leaders</h2>
      <p className="text-xl text-slate-600 max-w-2xl mx-auto">
        "Our AI is designed to support, not judge. It is a digital companion for students and a decision-support tool for educators."
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6 w-full text-left">
      <div className="p-6 rounded-2xl border bg-slate-50 flex gap-4">
        <CheckCircle2 className="text-emerald-500 shrink-0" />
        <p className="text-sm text-slate-600">Privacy-First approach ensuring psychological data is never exploited.</p>
      </div>
      <div className="p-6 rounded-2xl border bg-slate-50 flex gap-4">
        <CheckCircle2 className="text-emerald-500 shrink-0" />
        <p className="text-sm text-slate-600">Algorithm transparency for teachers to understand "why" a student is at risk.</p>
      </div>
    </div>

    <div className="pt-12 border-t w-full">
      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Presented By</h4>
      <p className="text-2xl font-black text-slate-900">Project AI-Empower Team</p>
      <p className="text-slate-500">Innovation for Education • 2024</p>
    </div>
  </div>
);
