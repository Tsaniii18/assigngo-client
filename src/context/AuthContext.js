
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api/authApi';
import { USER_ROLES, API_MESSAGES } from '../utils/constants';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const userData = localStorage.getItem('userData');

        if (accessToken && userData) {
          const parsedUser = JSON.parse(userData);

          try {
            const profileData = await authApi.getProfile();
            console.log('Profile data during init:', profileData);

            let userInfo = profileData;
            if (profileData.user) {
              userInfo = profileData.user;
            } else if (profileData.data && profileData.data.user) {
              userInfo = profileData.data.user;
            }

            const freshUser = {
              id: userInfo.id,
              username: userInfo.username,
              nim: userInfo.nim,
              role: userInfo.role,
              isAdmin: userInfo.role === USER_ROLES.ADMIN
            };

            setUser(freshUser);
            setIsAuthenticated(true);

            localStorage.setItem('userData', JSON.stringify(freshUser));
          } catch (profileError) {
            console.error('Profile validation failed:', profileError);
            logout();
          }
        } else {

          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (nim, password) => {
    try {
      console.log('Attempting login for NIM:', nim);

      const response = await authApi.login(nim, password);
      console.log('Login response:', response);

      const { token, refreshToken, user: userData } = response;

      if (!token || !userData) {
        console.error('Missing token or user data:', { token: !!token, userData: !!userData });
        return {
          success: false,
          message: 'Login gagal - data tidak lengkap'
        };
      }

      localStorage.setItem('accessToken', token);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }

      const userObj = {
        id: userData.id,
        username: userData.username,
        nim: userData.nim,
        role: userData.role,
        isAdmin: userData.role === USER_ROLES.ADMIN
      };

      localStorage.setItem('userData', JSON.stringify(userObj));

      setUser(userObj);
      setIsAuthenticated(true);

      console.log('Login successful for user:', userObj);

      return {
        success: true,
        data: userObj,
        message: response.message || 'Login berhasil'
      };

    } catch (error) {
      console.error('Login error:', error);

      let errorMessage = 'Login gagal';

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      return {
        success: false,
        message: errorMessage,
        error: error
      };
    }
  };

  const register = async (registrationData) => {
    try {
      console.log('Attempting registration for NIM:', registrationData.nim);

      const response = await authApi.register(
        registrationData.nim,
        registrationData.username,
        registrationData.password,
        registrationData.isAdmin
      );

      console.log('Register response:', response);

      const { token, refreshToken, user: userData } = response;

      if (!token || !userData) {
        console.error('Missing token or user data:', { token: !!token, userData: !!userData });
        return {
          success: false,
          message: 'Registrasi gagal - data tidak lengkap'
        };
      }

      localStorage.setItem('accessToken', token);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      }

      const userObj = {
        id: userData.id,
        username: userData.username,
        nim: userData.nim,
        role: userData.role || USER_ROLES.USER,
        isAdmin: (userData.role || USER_ROLES.USER) === USER_ROLES.ADMIN
      };

      localStorage.setItem('userData', JSON.stringify(userObj));

      setUser(userObj);
      setIsAuthenticated(true);

      console.log('Registration successful for user:', userObj);

      return {
        success: true,
        data: userObj,
        message: response.message || 'Registrasi berhasil'
      };

    } catch (error) {
      console.error('Registration error:', error);

      let errorMessage = 'Registrasi gagal';

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      return {
        success: false,
        message: errorMessage,
        error: error
      };
    }
  };

  const logout = () => {
    console.log('Logging out user');

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userData');

    setUser(null);
    setIsAuthenticated(false);

    console.log('Logout completed');
  };

  const updateProfile = async (updateData) => {
    try {
      console.log('Updating profile for user:', user?.id);

      const response = await authApi.updateProfile(updateData);
      console.log('Update profile response:', response);

      let userInfo = response;
      if (response.user) {
        userInfo = response.user;
      } else if (response.data && response.data.user) {
        userInfo = response.data.user;
      }

      const updatedUser = {
        ...user,
        username: userInfo.username || user.username,
      };

      setUser(updatedUser);
      localStorage.setItem('userData', JSON.stringify(updatedUser));

      console.log('Profile updated successfully');

      return {
        success: true,
        data: updatedUser,
        message: response.message || 'Profil berhasil diperbarui'
      };
    } catch (error) {
      console.error('Profile update error:', error);

      return {
        success: false,
        message: error.message || 'Gagal memperbarui profil',
        error: error
      };
    }
  };

  const isAdmin = () => {
    return user?.role === USER_ROLES.ADMIN || user?.isAdmin === true;
  };

  const isUser = () => {
    return user?.role === USER_ROLES.USER || (user && !user.isAdmin);
  };

  const getUserId = () => {
    return user?.id;
  };

  const getUserRole = () => {
    return user?.role || (user?.isAdmin ? USER_ROLES.ADMIN : USER_ROLES.USER);
  };

  const hasPermission = (requiredRole) => {
    if (!user || !isAuthenticated) return false;

    const userRole = getUserRole();

    if (userRole === USER_ROLES.ADMIN) return true;

    return userRole === requiredRole;
  };

  const canAccess = (feature) => {
    if (!user || !isAuthenticated) return false;

    const permissions = {

      'admin.dashboard': isAdmin(),
      'admin.users': isAdmin(),
      'admin.nims': isAdmin(),
      'admin.approve': isAdmin(),
      'admin.reports': isAdmin(),
      'admin.settings': isAdmin(),

      'user.dashboard': isAuthenticated,
      'user.surat.create': isUser() || isAdmin(),
      'user.surat.view': isAuthenticated,
      'user.profile': isAuthenticated,

      'surat.view': isAuthenticated,
      'profile.view': isAuthenticated
    };

    return permissions[feature] || false;
  };

  const refreshUserData = async () => {
    try {
      console.log('Refreshing user data...');

      const profileData = await authApi.getProfile();
      console.log('Profile data during refresh:', profileData);

      let userInfo = profileData;
      if (profileData.user) {
        userInfo = profileData.user;
      } else if (profileData.data && profileData.data.user) {
        userInfo = profileData.data.user;
      }

      const freshUser = {
        id: userInfo.id,
        username: userInfo.username,
        nim: userInfo.nim,
        role: userInfo.role,
        isAdmin: userInfo.role === USER_ROLES.ADMIN
      };

      setUser(freshUser);
      localStorage.setItem('userData', JSON.stringify(freshUser));

      console.log('User data refreshed');

      return {
        success: true,
        data: freshUser
      };
    } catch (error) {
      console.error('Refresh user data error:', error);

      logout();

      return {
        success: false,
        message: 'Sesi telah berakhir. Silakan login ulang.',
        error: error
      };
    }
  };

  const contextValue = {

    user,
    loading,
    isAuthenticated,

    login,
    register,
    logout,
    updateProfile,
    refreshUserData,

    isAdmin,
    isUser,
    getUserId,
    getUserRole,
    hasPermission,
    canAccess
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};