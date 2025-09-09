import { condition } from "./condition";

export interface dataPerson {
  id: number;
  name: string;
  age: number;
  height: number;
  weight: number;
  date_of_birth: string;
  email: string;
  photo: string;
  relationship:string;
  is_railway_employee:boolean;
  kiosk_id:number;
  isAdd?: boolean;
  check?: boolean;
}
export interface dataAddition {
  id: number;
  title: string;
  conditions: Array<condition>
  check: boolean;
}