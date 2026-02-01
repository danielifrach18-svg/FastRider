export interface AuthCredentials {
  name: string;
  phoneNumber: string;
}
export interface AuthVerifyCredentials {
  phoneNumber: string;
  code: string;
}
