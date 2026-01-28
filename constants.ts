
import { StudentProfile } from './types';

export const MOCK_STUDENTS: StudentProfile[] = [
  { id: '1', name: 'Ananya Sharma', grade: '9th A', attendance: 92, score: 15, riskLevel: 'Low', intervention: 'Maintain current progress' },
  { id: '2', name: 'Priya Verma', grade: '10th B', attendance: 65, score: 78, riskLevel: 'High', intervention: 'Immediate home visit scheduled' },
  { id: '3', name: 'Sneha Kapur', grade: '9th C', attendance: 84, score: 45, riskLevel: 'Medium', intervention: 'Counseling session recommended' },
  { id: '4', name: 'Riya Gupta', grade: '10th A', attendance: 88, score: 22, riskLevel: 'Low', intervention: 'Peer mentorship' },
  { id: '5', name: 'Meera Das', grade: '11th B', attendance: 50, score: 85, riskLevel: 'High', intervention: 'Financial support review' },
];

export const QUESTIONNAIRE_QUESTIONS = [
  { id: 'academicInterest', text: 'How interested are you in your school subjects?', icon: 'BookOpen' },
  { id: 'familySupport', text: 'How much does your family encourage your studies?', icon: 'Heart' },
  { id: 'mentalWellbeing', text: 'How happy and stress-free do you feel lately?', icon: 'Smile' },
  { id: 'attendanceConsistency', text: 'How easy is it for you to attend school daily?', icon: 'Calendar' },
  { id: 'futureAspiration', text: 'How confident are you about your career goals?', icon: 'Trophy' }
];
