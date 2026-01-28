
export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface StudentResponse {
  academicInterest: number;
  familySupport: number;
  mentalWellbeing: number;
  attendanceConsistency: number;
  futureAspiration: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  attendance: number;
  score: number;
  riskLevel: RiskLevel;
  intervention: string;
  lastResponse?: StudentResponse;
}

export enum SlideId {
  Title = 0,
  Problem = 1,
  Research = 2,
  Architecture = 3,
  StudentApp = 4,
  AIEngine = 5,
  TeacherApp = 6,
  HMDashboard = 7,
  Impact = 8,
  Conclusion = 9
}
