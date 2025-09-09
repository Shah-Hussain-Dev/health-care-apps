export interface Profile {
    id:                   number;
    user_id:              number;
    qb_id:                string;
    dialog_id:            null;
    qb_login:             string;
    qb_password:          string;
    doctor_department_id: number;
    specialist:           string;
    registration_number:  number;
    about:                string;
    experience:           string;
    last_active:          Date;
    atm_id:               string;
    digital_signature:    string;
    tenant_id:            string;
    live_status:          number;
    created_at:           Date;
    updated_at:           Date;
    busy_status:          number;
    user:                 Doctor;
}

export interface Doctor {
    id:                         number;
    department_id:              number;
    first_name:                 string;
    last_name:                  string;
    email:                      string;
    city:                       string;
    designation:                string;
    specialist:                 string;
    phone:                      string;
    is_super_admin_default:     number;
    gender:                     number;
    is_admin_default:           number;
    qualification:              string;
    blood_group:                string;
    dob:                        string;
    email_verified_at:          Date;
    owner_id:                   number;
    owner_type:                 string;
    status:                     number;
    language:                   string;
    username:                   null;
    hospital_name:              string;
    tenant_id:                  string;
    facebook_url:               null;
    twitter_url:                null;
    instagram_url:              null;
    linkedIn_url:               null;
    created_at:                 Date;
    updated_at:                 Date;
    theme_mode:                 string;
    hospital_type_id:           null;
    subscription_plan_id:       null;
    super_admin_users_roles_id: null;
    device_id:                  null;
    app_version:                null;
    source:                     null;
    source_type:                null;
    img_url:                    null;
    height:                     null;
    weight:                     null;
    kiosk_id:                   null;
    fingerprint:                null;
    token_expire:               null;
    country_id:                 null;
    state_id:                   null;
    city_id:                    null;
    user_delete_request_date:   null;
    full_name:                  string;
    age:                        number;
}


export interface Stats {
    upcoming:  number;
    complete:  number;
    cancelled: number;
    missed:    number;
}

export interface LoginProfile {
    id:                         number;
    department_id:              number;
    first_name:                 string;
    last_name:                  string;
    email:                      string;
    city:                       string;
    designation:                string;
    phone:                      string;
    is_super_admin_default:     number;
    gender:                     number;
    is_admin_default:           number;
    qualification:              string;
    blood_group:                string;
    dob:                        Date;
    email_verified_at:          Date;
    owner_id:                   number;
    owner_type:                 string;
    status:                     number;
    language:                   string;
    username:                   null;
    hospital_name:              string;
    tenant_id:                  string;
    facebook_url:               null;
    twitter_url:                null;
    instagram_url:              null;
    linkedIn_url:               null;
    created_at:                 Date;
    updated_at:                 Date;
    theme_mode:                 string;
    hospital_type_id:           null;
    subscription_plan_id:       null;
    super_admin_users_roles_id: null;
    device_id:                  null;
    app_version:                null;
    source:                     null;
    source_type:                null;
    img_url:                    null;
    height:                     null;
    weight:                     null;
    kiosk_id:                   null;
    fingerprint:                null;
    token_expire:               null;
    country_id:                 null;
    state_id:                   null;
    city_id:                    null;
    user_delete_request_date:   null;
    name:                       string;
    full_name:                  string;
    age:                        number;
}


export interface DoctorSlots {
    slots_time: string;
    status:     boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled' | 'missed';
  type: 'video' | 'phone' | 'in-person';
  duration: number; // in minutes
  notes?: string;
}

export interface Schedule {
    id:                  number;
    patient_id:          number;
    doctor_id:           number;
    department_id:       number;
    member_id:           string;
    opd_date:            Date;
    problem:             string;
    reason_id:           null;
    comment:             null;
    appointment_type:    string;
    is_completed:        number;
    appointment_status:  string;
    tenant_id:           string;
    created_at:          Date;
    updated_at:          Date;
    patient_patint_id:   number;
    appointments_id:     string;
    qb_dialog_id:        string;
    meet_link:           string;
    recorded_video_link: null;
    channel_name:        string;
    uid_one:             string;
    token_one:           string;
    uid_two:             string;
    token_two:           string;
    uid_app:             string;
    token_app:           string;
    appointment_date:    Date;
    appointment_time:    string;
}


export interface DashboardStats {
  totalAppointments: number;
  upcoming: number;
  completed: number;
  cancelled: number;
  missed: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  doctor: LoginProfile | null;
  token: string | null;
  hasSeenOnboarding: boolean;
}

export interface AppointmentFilters {
  status?: 'all' | 'upcoming' | 'completed' | 'cancelled' | 'missed';
  dateRange?: {
    start: string;
    end: string;
  };
  searchQuery?: string;
}

export interface Appointments {
    appointment: Appointment;
    patient:     Patient;
    doctor:      Doctor;
}

export interface Appointment {
    appointments_id:     string;
    appointment_date:    Date;
    appointment_time:    string;
    appointment_status:  string;
    appointment_type:    string;
    reason:              null;
    comment:             null;
    video_call_duration: null;
    per_patient_time:    string;
    created_at:          Date;
    updated_at:          Date;
    app_id:              string;
    recorded_video_link: null;
    channel_name:        null;
    token:               null;
    uid:                 string;
    patient_agora_id:string;
    patient_agora_token:string;
    doctor_agora_id:string;
   doctor_agora_token:string;
}

export interface Doctor {
    id:         number;
    full_name:  string;
    phone:      string;
    specialist: string;
}

export interface Patient {
    id:      number;
    name:    string;
    age:     number;
    gender:  string;
    phone:   string;
    problem: string;
    img_url: string;
}
export interface PrescriptionList {
    id:  number;
    pdf: null;
    date:       Date;
    created_at: Date;
    updated_at: Date;
}
export interface Reports {
    name:   string;
    icon:   string;
    result: Result[];
}



export interface Result {
    report_id:   number;
    date:        Date;
    report:      string;
    report_type: string;
}

export interface Vitals {
    height:            number;
    weight:            number;
    bmi:               number;
    hydration:         number;
    fat:               number;
    bone_mass:         null;
    pulse_rate:        number;
    blood_pressure:    string;
    oxygen_saturation: number;
    temperature:       number;
    health_score:      string;
    metabolic_Age:     number;
    v_fat:             number;
    muscle_quality:    number;
}

// New types for API schedule response
export interface ScheduleDay {
  id: number;
  doctor_id: number;
  schedule_id: number;
  available_on: string; // e.g., 'Monday'
  available_from: string; // e.g., '10:00:00'
  available_to: string; // e.g., '18:00:00'
  created_at: string;
  updated_at: string;
}

export interface ApiSchedule {
  id: number;
  doctor_id: number;
  per_patient_time: string; // e.g., '00:15:00'
  tenant_id: string;
  created_at: string;
  updated_at: string;
  schedule_days: ScheduleDay[];
}


