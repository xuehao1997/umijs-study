import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserInfo {
  name: string;
  email: string;
  age: number;
  avatar: string;
}

interface UserState {
  userInfo: UserInfo;
  isLoggedIn: boolean;
  theme: 'light' | 'dark';
  language: 'zh' | 'en';
}

const initialState: UserState = {
  userInfo: {
    name: '访客',
    email: 'guest@example.com',
    age: 0,
    avatar: '',
  },
  isLoggedIn: false,
  theme: 'light',
  language: 'zh',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<UserInfo>) => {
      state.userInfo = action.payload;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.userInfo = {
        name: '访客',
        email: 'guest@example.com',
        age: 0,
        avatar: '',
      };
      state.isLoggedIn = false;
    },
    updateUserInfo: (state, action: PayloadAction<Partial<UserInfo>>) => {
      state.userInfo = { ...state.userInfo, ...action.payload };
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<'zh' | 'en'>) => {
      state.language = action.payload;
    },
  },
});

export const {
  login,
  logout,
  updateUserInfo,
  toggleTheme,
  setTheme,
  setLanguage,
} = userSlice.actions;
export default userSlice.reducer;
