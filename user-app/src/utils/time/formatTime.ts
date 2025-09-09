import moment from "moment";

export const formatTime = (timestamp:string) => {
    return moment(timestamp, 'HH:mm:ss').format('HH:mm');
  };

  export const formatTimeToAMPM = (time: string): string => {
    const [hourStr, minuteStr] = time.split(':');
    let hour = parseInt(hourStr);
    const minute = parseInt(minuteStr);
  
    let period = 'AM';
    if (hour >= 12) {
      period = 'PM';
      if (hour > 12) {
        hour -= 12;
      }
    }
    if (hour === 0) {
      hour = 12;
    }
  
    return `${hour}:${minute < 10 ? '0' : ''}${minute} ${period}`;
  };
  

  