interface IUser {
  id: string
  username: string
  email: string
}

export interface ILoginRequest {
  email: string
  password: string
}

export interface AuthUserApiResponse {
  user: IUser
  access_token: string
}
