import { apiClient } from '@/lib/axios';

export enum UserAccountTypes {
  LogisticProvider = 'logisticProvider',
  Business = 'business',
  Individual = 'individual'
}

export interface LoginUserRequestDto {
  email?: string;
  password?: string;
}

export const loginUser = async (data: LoginUserRequestDto) => {
  return apiClient.post('/users/login', data);
};

export const refreshUserToken = async (token: string, refreshToken: string) => {
  return apiClient.post('/users/refresh-jwt', { refreshToken });
};

export const getUserAccount = async (businessId: string, search?: string) => {
  return apiClient.get('/users/account', {
    params: {
      BusinessId: businessId,
      Search: search
    }
  });
};
