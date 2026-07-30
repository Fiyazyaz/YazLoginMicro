import axios from 'axios';
import { CreateAccountRequest, LoginRequest, UserResponse } from '../types/User';

// All calls go to yaz-fe (the BFF). yaz-fe itself forwards to yaz-be based
// on its own application.yml config - the React app never talks to yaz-be
// directly.
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export interface ApiError {
  message: string;
  status?: number;
}

function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string } | undefined;
    return {
      message: data?.message || err.message || 'Something went wrong',
      status: err.response?.status,
    };
  }
  return { message: 'Something went wrong' };
}

export async function registerUser(request: CreateAccountRequest): Promise<UserResponse> {
  try {
    const response = await apiClient.post<UserResponse>('/api/auth/register', request);
    return response.data;
  } catch (err) {
    throw toApiError(err);
  }
}

export async function loginUser(request: LoginRequest): Promise<UserResponse> {
  try {
    const response = await apiClient.post<UserResponse>('/api/auth/login', request);
    return response.data;
  } catch (err) {
    throw toApiError(err);
  }
}

export default apiClient;
