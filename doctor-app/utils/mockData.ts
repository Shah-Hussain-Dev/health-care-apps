import { Appointment, DashboardStats, Doctor, Schedule } from '../types';

export const mockDoctor: Doctor = {
  id: 1,
  full_name: 'Dr. Sarah Johnson',
  email: 'sarah.johnson@doctorconnect.com',
  phone: '+1 (555) 123-4567',
  dob: '1985-03-15',
  // speciality: 'Cardiology',
  designation: 'Senior Consultant',
  qualification: 'MD, PhD in Cardiology',
  blood_group: 'O+',
  // experience: 12,
  // about: 'Dr. Sarah Johnson is a board-certified cardiologist with over 12 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology and cardiac rehabilitation.',
};

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientName: 'John Doe',
    patientPhone: '+1 (555) 987-6543',
    date: '2025-01-20',
    time: '09:00',
    status: 'upcoming',
    type: 'video',
    duration: 30,
    notes: 'Follow-up consultation for hypertension',
  },
  {
    id: '2',
    patientName: 'Jane Smith',
    patientPhone: '+1 (555) 456-7890',
    date: '2025-01-20',
    time: '10:30',
    status: 'upcoming',
    type: 'video',
    duration: 45,
    notes: 'Initial consultation for chest pain',
  },
  {
    id: '3',
    patientName: 'Mike Johnson',
    patientPhone: '+1 (555) 234-5678',
    date: '2025-01-19',
    time: '14:00',
    status: 'completed',
    type: 'video',
    duration: 30,
    notes: 'Cardiac check-up - all normal',
  },
  {
    id: '4',
    patientName: 'Emily Brown',
    patientPhone: '+1 (555) 345-6789',
    date: '2025-01-19',
    time: '15:30',
    status: 'missed',
    type: 'video',
    duration: 30,
    notes: 'Patient did not join the call',
  },
  {
    id: '5',
    patientName: 'David Wilson',
    patientPhone: '+1 (555) 567-8901',
    date: '2025-01-18',
    time: '11:00',
    status: 'cancelled',
    type: 'video',
    duration: 30,
    notes: 'Patient cancelled due to emergency',
  },
];

export const mockSchedule: Schedule[] = [
  {
    id: '1',
    dayOfWeek: 1, // Monday
    startTime: '09:00',
    endTime: '17:00',
    isAvailable: true,
    breakStart: '12:00',
    breakEnd: '13:00',
  },
  {
    id: '2',
    dayOfWeek: 2, // Tuesday
    startTime: '09:00',
    endTime: '17:00',
    isAvailable: true,
    breakStart: '12:00',
    breakEnd: '13:00',
  },
  {
    id: '3',
    dayOfWeek: 3, // Wednesday
    startTime: '09:00',
    endTime: '17:00',
    isAvailable: true,
    breakStart: '12:00',
    breakEnd: '13:00',
  },
  {
    id: '4',
    dayOfWeek: 4, // Thursday
    startTime: '09:00',
    endTime: '17:00',
    isAvailable: true,
    breakStart: '12:00',
    breakEnd: '13:00',
  },
  {
    id: '5',
    dayOfWeek: 5, // Friday
    startTime: '09:00',
    endTime: '15:00',
    isAvailable: true,
    breakStart: '12:00',
    breakEnd: '13:00',
  },
  {
    id: '6',
    dayOfWeek: 6, // Saturday
    startTime: '10:00',
    endTime: '14:00',
    isAvailable: false,
  },
  {
    id: '7',
    dayOfWeek: 0, // Sunday
    startTime: '10:00',
    endTime: '14:00',
    isAvailable: false,
  },
];

export const mockDashboardStats: DashboardStats = {
  totalAppointments: mockAppointments.length,
  upcoming: mockAppointments.filter(apt => apt.status === 'upcoming').length,
  completed: mockAppointments.filter(apt => apt.status === 'completed').length,
  cancelled: mockAppointments.filter(apt => apt.status === 'cancelled').length,
  missed: mockAppointments.filter(apt => apt.status === 'missed').length,
};

export const todayEngagementData = [
  { time: '09:00', patient: 'John Doe', status: 'completed', duration: 30 },
  { time: '10:30', patient: 'Jane Smith', status: 'upcoming', duration: 45 },
  { time: '14:00', patient: 'Mike Johnson', status: 'upcoming', duration: 30 },
  { time: '15:30', patient: 'Emily Brown', status: 'upcoming', duration: 30 },
];