
import { IMAGE } from "images/Image";
import { apiCallWithHeader } from "utils/api/apiCall";
import { UPLOADED_REPORTS_LIST } from "./Const";
export const phonesAreaCodes = [
  {
    id: 0,
    img: IMAGE.flag,
    name: "America",
    code: "+91",
  },
  {
    id: 1,
    img: IMAGE.flag,
    name: "Afghanistan",
    code: "+93",
  },
  {
    id: 2,
    img: IMAGE.flag,
    name: "Albania",
    code: "+355",
  },
  {
    id: 3,
    img: IMAGE.flag,
    name: "Algeria",
    code: "+213",
  },
  {
    id: 4,
    img: IMAGE.flag,
    name: "American Samoa",
    code: "+1-684",
  },
  {
    id: 5,
    img: IMAGE.flag,
    name: "Andorra",
    code: "+376",
  },
  {
    id: 6,
    img: IMAGE.flag,
    name: "Angola",
    code: "+244",
  },
  {
    id: 7,
    img: IMAGE.flag,
    name: "Anguilla",
    code: "+1-264",
  },
];

export const productsData = [
  {
    id:1,
    name: 'Advance Health ATM',
    description:
      '69+ Test Parameters. Available in Standing Model in Metal & FRP body. Customizable to expand test range to 100+ tests.',
    link: 'https://yolohealth.in/healthatm-advanced',
    img:IMAGE.atm_five,
    isModelAvailable:true,
  },
  {
    id:2,
    name: 'Health Bag',
    description:
      '34 Test Parameters. Available in Easy to Carry Bag Model. Convenient for remote, geographically difficult terrains, and home care.',
    link: 'https://yolohealth.in/health-bag',
    img:IMAGE.atm_two,
    isModelAvailable:true,
  },
  {
    id:3,
    name: 'Mobile Medical Unit',
    description:
      'YoloHealth Mobile Medical Unit, is a Mobile Health Clinic designed to provide essential medical care to underserved or remote populations.',
    link: 'https://yolohealth.in/mobile-medical-unit/',
    img:IMAGE.atm_three,
    isModelAvailable:true,
  },
  // {
  //   name: 'Yolo Kompact',
  //   description:
  //     '34 Test Parameters. Made for use at clinics, small nursing homes, B2B sales, and self-health monitoring at homes.',
  //   link: 'https://yolohealth.in/',
  //   img:IMAGE.atm_one,
  // },
  {
    id:4,
    name: 'Wall Mount Model',
    description:
      '34 Test Parameters. Available in Standing & Wall Mount Models.',
    link: 'https://yolohealth.in/healthatm-basic/',
    img:IMAGE.atm_one,
    isModelAvailable:true,
  },
];

export const mapCategoryToFolder = (category:string) => {
  switch (category?.toLowerCase()) {
    case 'test report':
    case 'report':
    case 'blood test':
      return 'Test Reports';

    case 'prescriptions':
    case 'medication':
      return 'Prescriptions';

    case 'scan':
    case 'x-ray':
    case 'mri':
    case 'ct':
    case 'scans & imaging':
      return 'Scans & Imaging';

    case 'insurance':
      return 'Insurance';

    case 'vaccination':
    case 'immunization':
      return 'Vaccination Records';

    case 'history':
    case 'discharge':
    case 'medical history':
      return 'Medical History';
    case 'others':
      return 'Others';

    default:
      return 'Uncategorized';
  }
};

export const getReportList = async () => {
  try {
    const res = await apiCallWithHeader(UPLOADED_REPORTS_LIST, 'GET', null);

    if (res?.status && res?.data?.data) {
      return res.data.data.map(item => ({
        id: String(item.id),
        title: item.title,
        category: item.category, // ✅ mapped folder
        file_type: item.file_type,
        uploaded_at: item.created_at,
        file_path: item.file_path,
        file_size: 'N/A',
      }));
    }
    return [];
  } catch (error) {
    console.log('Error while fetching report list', error);
    throw error;
  }
};

