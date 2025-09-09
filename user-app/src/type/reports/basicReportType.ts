// export interface BasicReportType {
//   report: Report[];
// }

export interface ReportPatientType {
  id: number;
  photo: null;
  name: string;
  email: string;
  gender: string;
  age: null;
  user_id: number;
  qb_id: null;
  qb_login: null;
  qb_password: null;
  is_railway_employee: null;
  date_of_birth: Date;
  relationship: null;
  height: number;
  weight: number;
  is_primary: null;
  is_linux_user: null;
  reg_kiosk_id: null;
  fingerprint: string;
  kiosk_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface BasicReportType {
  id: number;
  healthscore: number;
  parameters: Parameter[];
  timeStamp:string
}

export interface  Parameter {
  name: string;
  value: number;
  inference: string;
  color: string;
  unit: string;
  icon: string;
  id: number;
  is_improvement:boolean;
}


export interface LatestReportTypes {
  s3_pdf:string;
  report_type:string;
  created_at: string;
}