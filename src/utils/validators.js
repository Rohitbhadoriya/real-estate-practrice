export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[\+]?[1-9][\d]{0,15}$/;
  return re.test(phone.replace(/[\s\-\(\)]/g, ''));
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\w\W]{8,}$/;
  return re.test(password);
};

export const validatePrice = (price) => {
  return !isNaN(price) && price >= 0;
};

export const validateArea = (area) => {
  return !isNaN(area) && area > 0;
};

export const validateCoordinates = (lat, lng) => {
  return !isNaN(lat) && !isNaN(lng) && 
         lat >= -90 && lat <= 90 && 
         lng >= -180 && lng <= 180;
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateFileType = (file, allowedTypes) => {
  if (!file) return false;
  return allowedTypes.includes(file.type);
};

export const validateFileSize = (file, maxSizeMB) => {
  if (!file) return false;
  return file.size <= maxSizeMB * 1024 * 1024;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== '';
};

export const validateArrayNotEmpty = (array) => {
  return Array.isArray(array) && array.length > 0;
};