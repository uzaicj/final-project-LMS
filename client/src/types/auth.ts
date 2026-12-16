
export type AuthUser = {
  _id: string;
  name: string;
  email: string;
};

export type SignupResponse = {
  user: AuthUser;
};

export type SigninResponse = {
  token: string;
  user: AuthUser;
};

export type CurrentUserResponse = {
  user: AuthUser;
};

export type AuthContextValue = {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
};
