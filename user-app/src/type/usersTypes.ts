export interface currentUserType {
  id: number;
  department_id: number;
  first_name: string;
  last_name: null;
  email: string;
  city: null;
  designation: null;
  phone: string;
  is_super_admin_default: number;
  gender: number;
  is_admin_default: number;
  qualification: null;
  blood_group: null;
  dob: Date;
  email_verified_at: Date;
  owner_id: number;
  owner_type: string;
  status: number;
  language: string;
  username: null;
  hospital_name: string;
  tenant_id: string;
  facebook_url: null;
  twitter_url: null;
  instagram_url: null;
  linkedIn_url: null;
  created_at: Date;
  updated_at: Date;
  theme_mode: string;
  hospital_type_id: null;
  subscription_plan_id: null;
  super_admin_users_roles_id: null;
  device_id: null;
  app_version: number;
  source: string;
  source_type: string;
  img_url: string;
  photo?: string;
  height: string;
  weight: string;
  kiosk_id: string;
  fingerprint: null;
  token_expire: null;
  country_id: null;
  state_id: null;
  profile_id: number;
  city_id: null;
  user_delete_request_date: null;
  user_id: number;
  name: string;
  full_name: string;
  age: number;
  patient_id: number;
  patient: Patient;
}

export interface Patient {
  id: number;
  user_id: number;
  tenant_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface membersTypes {
  age: number;
  created_at: Date;
  first_name?: string;
  date_of_birth: Date;
  email: string;
  fingerprint: null;
  gender: string;
  height: number;
  id: number;
  is_linux_user: null;
  is_primary: boolean;
  is_railway_employee: number;
  kiosk_id: string;
  name: string;
  phone: string;
  photo: string;
  qb_id: null;
  qb_login: null;
  qb_password: null;
  reg_kiosk_id: null;
  relationship: string;
  updated_at: Date;
  user_id: number;
  weight: number;
}





export interface profileTypes {
  age:                 number;
  created_at:          Date;
  date_of_birth:       Date;
  dob:                 Date;
  email:               string;
  fingerprint:         null;
  gender:              string;
  height:              number;
  id:                  number;
  image_url:           string;
  is_linux_user:       null;
  is_primary:          number;
  is_railway_employee: null;
  kiosk_id:            string;
  name:                string;
  phone:               string;
  photo:               string;
  profile_id:          number;
  qb_id:               string;
  qb_login:            string;
  qb_password:         string;
  reg_kiosk_id:        null;
  relationship:        null;
  tenant_id:           null;
  updated_at:          Date;
  user_id:             number;
  weight:              number;
}
