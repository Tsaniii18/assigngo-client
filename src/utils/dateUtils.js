

export const formatDate = (date) => {
  if (!date) return '-';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';

    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();

    return `${day}/${month}/${year}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return '-';
  }
};

export const formatDateTime = (date) => {
  if (!date) return '-';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';

    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}`;
  } catch (error) {
    console.error('Error formatting date time:', error);
    return '-';
  }
};

export const formatDateTimeWithSeconds = (date) => {
  if (!date) return '-';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';

    const day = d.getDate().toString().padStart(2, '0');
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const year = d.getFullYear();
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const seconds = d.getSeconds().toString().padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  } catch (error) {
    console.error('Error formatting date time with seconds:', error);
    return '-';
  }
};

export const getRelativeTime = (date) => {
  if (!date) return '-';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';

    const now = new Date();
    const diffInMs = now.getTime() - d.getTime();
    const diffInSeconds = Math.floor(diffInMs / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInWeeks = Math.floor(diffInDays / 7);
    const diffInMonths = Math.floor(diffInDays / 30);
    const diffInYears = Math.floor(diffInDays / 365);

    if (diffInSeconds < 60) {
      return diffInSeconds <= 1 ? 'baru saja' : `${diffInSeconds} detik lalu`;
    } else if (diffInMinutes < 60) {
      return diffInMinutes === 1 ? '1 menit lalu' : `${diffInMinutes} menit lalu`;
    } else if (diffInHours < 24) {
      return diffInHours === 1 ? '1 jam lalu' : `${diffInHours} jam lalu`;
    } else if (diffInDays < 7) {
      return diffInDays === 1 ? '1 hari lalu' : `${diffInDays} hari lalu`;
    } else if (diffInWeeks < 4) {
      return diffInWeeks === 1 ? '1 minggu lalu' : `${diffInWeeks} minggu lalu`;
    } else if (diffInMonths < 12) {
      return diffInMonths === 1 ? '1 bulan lalu' : `${diffInMonths} bulan lalu`;
    } else {
      return diffInYears === 1 ? '1 tahun lalu' : `${diffInYears} tahun lalu`;
    }
  } catch (error) {
    console.error('Error getting relative time:', error);
    return '-';
  }
};

export const formatDateToISO = (date) => {
  if (!date) return '';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '';

    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  } catch (error) {
    console.error('Error formatting date to ISO:', error);
    return '';
  }
};

export const formatDateForDatabase = (date) => {
  if (!date) return '';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '';

    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    const hours = d.getHours().toString().padStart(2, '0');
    const minutes = d.getMinutes().toString().padStart(2, '0');
    const seconds = d.getSeconds().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  } catch (error) {
    console.error('Error formatting date for database:', error);
    return '';
  }
};

export const parseDate = (dateString) => {
  if (!dateString) return null;

  try {

    let date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      return date;
    }

    if (dateString.includes('/')) {
      const parts = dateString.split('/');
      if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);

        date = new Date(year, month, day);
        if (!isNaN(date.getTime())) {
          return date;
        }
      }
    }

    if (dateString.includes('-')) {
      const parts = dateString.split('-');
      if (parts.length === 3) {

        const firstPart = parseInt(parts[0], 10);
        const lastPart = parseInt(parts[2], 10);

        if (firstPart > 31 || lastPart < 100) {

          const year = parseInt(parts[0], 10);
          const month = parseInt(parts[1], 10) - 1;
          const day = parseInt(parts[2], 10);

          date = new Date(year, month, day);
        } else {

          const day = parseInt(parts[0], 10);
          const month = parseInt(parts[1], 10) - 1;
          const year = parseInt(parts[2], 10);

          date = new Date(year, month, day);
        }

        if (!isNaN(date.getTime())) {
          return date;
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Error parsing date:', error);
    return null;
  }
};

export const isValidDate = (date) => {
  if (!date) return false;

  try {
    const d = date instanceof Date ? date : new Date(date);
    return !isNaN(d.getTime());
  } catch (error) {
    return false;
  }
};

export const getStartOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const getEndOfDay = (date) => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

export const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const subtractDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() - days);
  return d;
};

export const getDaysDifference = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const isToday = (date) => {
  const today = new Date();
  const d = new Date(date);

  return d.getDate() === today.getDate() &&
         d.getMonth() === today.getMonth() &&
         d.getFullYear() === today.getFullYear();
};

export const isYesterday = (date) => {
  const yesterday = subtractDays(new Date(), 1);
  const d = new Date(date);

  return d.getDate() === yesterday.getDate() &&
         d.getMonth() === yesterday.getMonth() &&
         d.getFullYear() === yesterday.getFullYear();
};

export const getMonthName = (month) => {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  return months[month] || '';
};

export const getDayName = (day) => {
  const days = [
    'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'
  ];

  return days[day] || '';
};

export const formatDateIndonesian = (date) => {
  if (!date) return '-';

  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';

    const dayName = getDayName(d.getDay());
    const day = d.getDate();
    const monthName = getMonthName(d.getMonth());
    const year = d.getFullYear();

    return `${dayName}, ${day} ${monthName} ${year}`;
  } catch (error) {
    console.error('Error formatting date in Indonesian:', error);
    return '-';
  }
};

const dateUtils = {
  formatDate,
  formatDateTime,
  formatDateTimeWithSeconds,
  getRelativeTime,
  formatDateToISO,
  formatDateForDatabase,
  parseDate,
  isValidDate,
  getStartOfDay,
  getEndOfDay,
  addDays,
  subtractDays,
  getDaysDifference,
  isToday,
  isYesterday,
  getMonthName,
  getDayName,
  formatDateIndonesian
};

export default dateUtils;
