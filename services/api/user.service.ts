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

export interface RegisterUserRequestDto {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber: string;
  businessName?: string;
  accountType: string;
}

export const loginUser = async (data: LoginUserRequestDto) => {
  return apiClient.post('/users/login', data);
};

export const registerUser = async (data: RegisterUserRequestDto) => {
  return apiClient.post('/users', data);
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
