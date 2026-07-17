import React, { createContext, useState, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { clientApi } from '../services/clientApi';

interface Client {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  createdAt: string;
}

interface ClientAuthContextType {
  client: Client | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, clientData: Client) => Promise<void>;
  logout: () => Promise<void>;
  updateClientState: (clientData: Client) => void;
}

export const ClientAuthContext = createContext<ClientAuthContextType>({
  client: null,
  token: null,
  isLoading: true,
  login: async () => {},
  logout: async () => {},
  updateClientState: () => {},
});

export const ClientAuthProvider = ({ children }: { children: ReactNode }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync('clientToken');
        if (storedToken) {
          const res = await clientApi.getProfile(storedToken);
          if (res.success) {
            setToken(storedToken);
            setClient(res.client);
          } else {
            await SecureStore.deleteItemAsync('clientToken');
          }
        }
      } catch (error) {
        console.log('Failed to load client auth state', error);
        await SecureStore.deleteItemAsync('clientToken');
      } finally {
        setIsLoading(false);
      }
    };
    loadAuth();
  }, []);

  const login = async (newToken: string, clientData: Client) => {
    try {
      await SecureStore.setItemAsync('clientToken', newToken);
      setToken(newToken);
      setClient(clientData);
    } catch (e) {
      console.log('Failed to save client auth token', e);
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync('clientToken');
      setToken(null);
      setClient(null);
    } catch (e) {
      console.log('Failed to delete client auth token', e);
    }
  };

  const updateClientState = (clientData: Client) => {
    setClient(clientData);
  };

  return (
    <ClientAuthContext.Provider value={{ client, token, isLoading, login, logout, updateClientState }}>
      {children}
    </ClientAuthContext.Provider>
  );
};
