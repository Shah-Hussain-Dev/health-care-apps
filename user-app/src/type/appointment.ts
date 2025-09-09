export interface AppointmentType {
  date: string;
  appointment: Appointment;
}
export interface Appointment {
  doctor:             Doctor;
  id:                 number;
  meet_link:          string;
  date:               string;
  start_time:         string;
  end_time:           string;
  status:             string;
  title:              string;
  appointments_id:    string;
  start_quarter:      string;
  duration_quarters:  string;
  qb_dialog_id:       string;
  patient_name:       string;
  str_date:           string;
  patient:            Patient;
  prescriptions:      any[];
  appointment_number: number;
  status_comp:        string;
  appointment_str:    string;
  has_started:        boolean;
}

export interface Doctor {
  id:                  number;
  name:                string;
  profile_pic:         null;
  qb_id:               null;
  description:         string;
  experience:          string;
  expertise:           string;
  languages:           string;
  address:             string;
  registration_number: number;
  fees:                string;
  qualifications:      string;
  first_name:          string;
  available:           boolean;
  dialog_id:           null;
  qb_password:         null;
}

export interface Patient {
  id:                  number;
  name:                string;
  photo_url:           string;
  age:                 number;
  gender:              string;
  email:               string;
  is_primary:          boolean;
  height:              string;
  weight:              string;
  qb_id:               string;
  qb_login:            string;
  qb_password:         string;
  dialog_id:           string;
  date_of_birth:       string;
  relationship:        null;
  bmi:                 number;
  profile_pic:         string;
  mobile:              string;
  is_railway_employee: boolean;
  has_free_test:       boolean;
  fingerprint:         null;
  kiosk_id:            string;
}

