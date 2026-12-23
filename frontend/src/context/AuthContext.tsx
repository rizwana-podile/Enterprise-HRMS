import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { User, UserRole, Employee, Organization } from "../types/index.js";
import { api } from "../services/api.js";

interface AuthContextType {
  user: User | null;
  employee: Employee | null;
  organization: Organization | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  hasRole: (...roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const safeGetItem = (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } };
  const [token, setToken] = useState<string | null>(() => safeGetItem("accessToken"));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchCurrentUser = useCallback(async () => {
    try {
      const storedToken = safeGetItem("accessToken");
      if (!storedToken) {
        setIsLoading(false);
        return;
      }
      const res = await api.get<{ success: boolean; data: any }>("/auth/me");
      if (res.data) {
        setUser({
          id: res.data.userId,
          email: res.data.email,
          role: res.data.role,
          status: res.data.status,
          organizationId: res.data.organizationId,
          employeeId: res.data.employeeId,
        });

        if (res.data.employeeId) {
          const empRes = await api.get<{ success: boolean; data: Employee }>("/employees/me");
          setEmployee(empRes.data);
        }
        if (res.data.organizationId) {
          const orgRes = await api.get<{ success: boolean; data: Organization }>(`/organizations/${res.data.organizationId}`);
          setOrganization(orgRes.data);
        }
      }
    } catch {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setUser(null);
      setEmployee(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const login = async (email: string, pass: string) => {
    const res = await api.post<{
      success: boolean;
      data: {
        user: any;
        accessToken: string;
        refreshToken: string;
        employee: any;
        organization: any;
      };
    }>("/auth/login", { email, password: pass });

    const { user: u, accessToken, refreshToken, employee: emp, organization: org } = res.data;
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    setToken(accessToken);
    setUser(u);
    setEmployee(emp);
    setOrganization(org);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    setEmployee(null);
    setOrganization(null);
    setToken(null);
  };

  const hasRole = (...roles: UserRole[]) => {
    if (!user) return false;
    if (user.role === UserRole.SUPER_ADMIN) return true;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        employee,
        organization,
        token,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
