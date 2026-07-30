export interface CreateAccountRequest {
  firstName: string;
  middleName: string;
  lastName: string;
  username: string;
  password: string;
  aadhar: string;
  pan: string;
  phoneNumber: string;
  address: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface UserResponse {
  firstName: string;
  middleName: string;
  lastName: string;
  username: string;
  aadhar: string;
  pan: string;
  phoneNumber: string;
  address: string;
}
