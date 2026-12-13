import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./auth-context";
import api, {
  getToken,
  isAccountSuspended,
  isServerUnavailable,
  isUnauthorized,
} from "../api/client";
import SuspendedAccountModal from "../components/suspendedAccountModal/SuspendedAccountModal";
import SessionExpiredModal from "../components/sessionExpiredModal/SessionExpiredModal";
import SessionUnverifiedModal from "../components/sessionUnverifiedModal/SessionUnverifiedModal";
import {
  login as loginRequest,
  logout as logoutRequest,
  me,
  register as registerRequest,
  type LoginRequest,
  type RegisterRequest,
  type User,
} from "../api/auth";
import {
  updateProfile as updateProfileRequest,
  type UpdateProfileInput,
} from "../api/user";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => getToken() !== null);
  const [suspended, setSuspended] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [sessionUnverified, setSessionUnverified] = useState(false);
  const hasSession = user !== null;

  useEffect(() => {
    const interceptor = api.interceptors.response.use(undefined, (error) => {
      if (isAccountSuspended(error) && getToken()) {
        logoutRequest();
        setUser(null);
        setSuspended(true);
      }
      return Promise.reject(error);
    });

    return () => api.interceptors.response.eject(interceptor);
  }, []);

  useEffect(() => {
    if (!hasSession) return;

    const interceptor = api.interceptors.response.use(undefined, (error) => {
      if (isUnauthorized(error)) {
        logoutRequest();
        setUser(null);
        setSessionExpired(true);
      }
      return Promise.reject(error);
    });

    return () => api.interceptors.response.eject(interceptor);
  }, [hasSession]);

  useEffect(() => {
    const storedToken = getToken();

    if (!storedToken) return;

    let active = true;
    const isSameSession = () => active && getToken() === storedToken;

    me()
      .then((currentUser) => {
        if (isSameSession()) setUser(currentUser);
      })
      .catch((error) => {
        if (!isSameSession()) return;
        if (isUnauthorized(error)) logoutRequest();
        if (isServerUnavailable(error)) setSessionUnverified(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials: LoginRequest) => {
    const result = await loginRequest(credentials);
    setUser(result.user);
  };

  const register = async (credentials: RegisterRequest) => {
    const result = await registerRequest(credentials);
    setUser(result.user);
  };

  const logout = () => {
    logoutRequest();
    setUser(null);
  };

  const updateProfile = async (input: UpdateProfileInput) => {
    const { nickname } = await updateProfileRequest(input);
    setUser((current) => current && { ...current, nickname });
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateProfile }}
    >
      {children}
      {suspended && (
        <SuspendedAccountModal onClose={() => setSuspended(false)} />
      )}
      {sessionExpired && (
        <SessionExpiredModal onClose={() => setSessionExpired(false)} />
      )}
      {sessionUnverified && (
        <SessionUnverifiedModal onClose={() => setSessionUnverified(false)} />
      )}
    </AuthContext.Provider>
  );
};
