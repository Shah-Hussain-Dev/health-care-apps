import moment from 'moment';
  //  Format the date as 'YYYY-MM-DD'
export const formatDateYearWise = (date: string) => {
  const currentYear = new Date().getFullYear();
  // Parse the input date and set the year
  const parsedDate = moment(`${currentYear} ${date}`, 'YYYY DD MMM');
  // Format the date as 'YYYY-MM-DD'
  const formattedDate = parsedDate.format('YYYY-MM-DD');
  return formattedDate;
};


  // Format the date as 'DD MMM'
export const formateShortDate = (date: string) => {
  // Parse the input date
  const parsedDate = moment(date);
  // Format the date as 'DD MMM'
  const formattedDate = parsedDate.format('DD MMM');
  return formattedDate
};

//  formate timeStamp "2024-04-25 16:20:51" 
export function formatTimestamp(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
      return `${seconds} seconds ago`;
  } else if (minutes < 60) {
      return `${minutes} minutes ago`;
  } else if (hours < 24) {
      return `${hours} hours ago`;
  } else if (days === 1) {
      return `1 day ago`;
  } else {
      const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
      const formattedDate = date.toLocaleDateString('en-US', options);
      const [day, month, year] = formattedDate.split(' ');
      
      if (now.getFullYear() === date.getFullYear()) {
          return `${day}${day.endsWith(',') ? '' : ','} ${date.getDate()} ${month}`;
      } else {
          return `${day}${day.endsWith(',') ? '' : ','} ${date.getDate()} ${month} ${year}`;
      }
  }
}

export const formatDateShort = (date:any)=>{
  return  moment(date).format('ddd, DD MMMM')
}

export const formatFullDateAndTime = (date:any)=>{
  return moment(date).format('ddd, D MMM YYYY, h:mm A');
}

export function formatSocialMediaDate(inputDate:string) {
  // Convert input date to moment object
  const date = moment(inputDate, "DD-MM-YYYY HH:mm:ss");

  // Get the current date and time
  const now = moment();

  // Format the date in social media style
  const formattedDate = date.from(now); // e.g., "2 minutes ago" or "2 days ago"

  // If the date is more than a week ago, use a different format
  return date.isBefore(now.subtract(7, 'days')) 
    ? date.format("DD MMM, hh:mm A") // e.g., "12 Aug, 03:15 PM"
    : formattedDate;
}