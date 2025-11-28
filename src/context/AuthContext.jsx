import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

// Дані користувачів (в реальному проекті це було б в базі даних)
const users = [
  {
    id: 1,
    email: 'admin@fashionstore.com',
    password: 'admin123',
    firstName: 'Адмін',
    lastName: 'Адміністратор',
    phone: '+380123456789',
    address: 'Київ, вул. Хрещатик 1',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: 'user123',
    firstName: 'Анна',
    lastName: 'Петрова',
    phone: '+380987654321',
    address: 'Львів, вул. Стрийська 15',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
  }
];

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload,
        isAuthenticated: true,
        error: null
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        user: null,
        isAuthenticated: false,
        error: action.payload
      };

    case 'REGISTER_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload,
        isAuthenticated: true,
        error: null
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        error: null
      };

    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };

    default:
      return state;
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Перевіряємо чи є збережена сесія при завантаженні
  useEffect(() => {
    const savedUser = localStorage.getItem('fashionstore_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } catch (error) {
        localStorage.removeItem('fashionstore_user');
      }
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });

    // Симулюємо затримку API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      const userWithoutPassword = { ...user };
      delete userWithoutPassword.password;
      
      localStorage.setItem('fashionstore_user', JSON.stringify(userWithoutPassword));
      dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword });
      return true;
    } else {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Неправильний email або пароль' });
      return false;
    }
  };

  const register = async (userData) => {
    dispatch({ type: 'LOGIN_START' });

    // Симулюємо затримку API
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Перевіряємо чи користувач з таким email вже існує
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Користувач з таким email вже існує' });
      return false;
    }

    // Створюємо нового користувача
    const newUser = {
      id: users.length + 1,
      ...userData,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
    };

    delete newUser.password; // Не зберігаємо пароль в стані
    users.push({ ...newUser, password: userData.password });

    localStorage.setItem('fashionstore_user', JSON.stringify(newUser));
    dispatch({ type: 'REGISTER_SUCCESS', payload: newUser });
    return true;
  };

  const logout = () => {
    localStorage.removeItem('fashionstore_user');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = (userData) => {
    const updatedUser = { ...state.user, ...userData };
    localStorage.setItem('fashionstore_user', JSON.stringify(updatedUser));
    dispatch({ type: 'UPDATE_PROFILE', payload: userData });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    clearError
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};