export interface VitalReportTypes {
    patient: Patient;
    report:  Report[];
}

export interface Patient {
    id:                  number;
    photo:               string;
    name:                string;
    abha_address:        null;
    abha_number:         null;
    address1:            null;
    email:               string;
    gender:              string;
    age:                 number;
    user_id:             number;
    tenant_id:           string;
    qb_id:               string;
    qb_login:            string;
    qb_password:         string;
    is_railway_employee: null;
    date_of_birth:       Date;
    dob_year:            null;
    relationship:        null;
    height:              number;
    weight:              number;
    is_primary:          number;
    is_linux_user:       null;
    reg_kiosk_id:        null;
    fingerprint:         null;
    kiosk_id:            string;
    created_at:          Date;
    updated_at:          Date;
    busy_status:         number;
}

export interface Report {
    id:          number;
    healthscore: number;
    timeStamp:   Date;
    parameters:  Parameter[];
}

export interface Parameter {
    name:           string;
    value:          number;
    inference:      string;
    color:          string;
    unit:           string;
    icon:           string;
    id:             number;
    is_improvement: boolean;
}
