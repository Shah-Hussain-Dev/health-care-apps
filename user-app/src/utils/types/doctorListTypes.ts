export interface DoctorList {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  description: string;
  registration_number: number;
  fees: number;
  profile_picture: string;
  languages: null;
  experience: string;
  qualifications: string;
  expertise: string;
  designation: string;
  address: null;
  name: string;
  profile_pic: string;
  available: boolean;
  available_time: string;
  qb_id: string;
  qb_login: string;
  qb_password: string;
}

// export interface Address {
//   id: number;
//   owner_id: number;
//   owner_type: string;
//   address1: string;
//   address2: string;
//   city: string;
//   zip: string;
//   tenant_id: string;
//   created_at: Date;
//   updated_at: Date;
// }

// export interface Department {
//   id: number;
//   title: string;
//   description: null;
//   icon_url: string;
//   tenant_id: string;
//   created_at: Date;
//   updated_at: Date;
// }

// export interface Doctor {
//   id: number;
//   department_id: number;
//   first_name: string;
//   last_name: string;
//   email: string;
//   city: string;
//   designation: string;
//   phone: string;
//   is_super_admin_default: number;
//   gender: number;
//   is_admin_default: number;
//   qualification: string;
//   blood_group: string;
//   dob: Date;
//   email_verified_at: null;
//   owner_id: number;
//   owner_type: string;
//   status: number;
//   language: string;
//   username: null;
//   hospital_name: string;
//   tenant_id: string;
//   facebook_url: null;
//   twitter_url: null;
//   instagram_url: null;
//   linkedIn_url: null;
//   created_at: Date;
//   updated_at: Date;
//   theme_mode: string;
//   hospital_type_id: null;
//   subscription_plan_id: null;
//   super_admin_users_roles_id: null;
//   device_id: null;
//   img_url: null;
//   token_expire: null;
//   country_id: null;
//   state_id: null;
//   city_id: null;
//   full_name: string;
//   age: number;
// }

// export interface Schedules {
//   id: number;
//   doctor_id: number;
//   schedule_id: number;
//   available_on: string;
//   available_from: string;
//   available_to: string;
//   created_at: Date;
//   updated_at: Date;
// }

// export interface DrSchedule {
//   id: number;
//   doctor_id: number;
//   per_patient_time: string;
//   tenant_id: string;
//   created_at: Date;
//   updated_at: Date;
// }
