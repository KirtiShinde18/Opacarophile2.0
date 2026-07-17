import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
  adminEmail: string | null;
}

const initialState: AuthState = {
  isLoggedIn: false,
  token: null,
  adminEmail: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(
      state,
      action: PayloadAction<{ token: string; email: string }>
    ) {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.adminEmail = action.payload.email;
      
      // Persist login details
      AsyncStorage.setItem('isAdminLoggedIn', 'true');
      AsyncStorage.setItem('adminToken', action.payload.token);
      AsyncStorage.setItem('adminEmail', action.payload.email);
    },
    clearCredentials(state) {
      state.isLoggedIn = false;
      state.token = null;
      state.adminEmail = null;

      // Clear persisted details
      AsyncStorage.removeItem('isAdminLoggedIn');
      AsyncStorage.removeItem('adminToken');
      AsyncStorage.removeItem('adminEmail');
    },
    hydrateCredentials(
      state,
      action: PayloadAction<{ token: string; email: string }>
    ) {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.adminEmail = action.payload.email;
    },
  },
});

export const { setCredentials, clearCredentials, hydrateCredentials } = authSlice.actions;
export default authSlice.reducer;
