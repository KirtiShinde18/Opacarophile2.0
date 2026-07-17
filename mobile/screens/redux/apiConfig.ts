import { Platform } from 'react-native';

// Target local development IP/host. 
// Change '192.168.1.100' to your computer's actual local IP address if running on a physical device.
const LOCAL_IP = '192.168.43.103'; // Fallback to local network IP

export const API_BASE_URL = Platform.select({
  ios: `http://${LOCAL_IP}:5500`,
  android: `http://${LOCAL_IP}:5500`,
  default: `http://${LOCAL_IP}:5500`,
});

export const getFullImageUrl = (path?: string) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // Fallback to local server static folder if the database contains local relative paths
  return `${API_BASE_URL}${path}`;
};
