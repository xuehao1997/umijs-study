import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import {
  login,
  logout,
  updateUserInfo,
  toggleTheme,
  setTheme,
  setLanguage,
} from '../../../slices/userSlice';

const UserDemo: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { userInfo, isLoggedIn, theme, language } = useSelector((state: RootState) => state.user);

  const [loginForm, setLoginForm] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    age: 25,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  });

  const [editForm, setEditForm] = useState({
    name: userInfo.name,
    email: userInfo.email,
    age: userInfo.age,
  });

  const handleLogin = () => {
    dispatch(login(loginForm));
    setEditForm({
      name: loginForm.name,
      email: loginForm.email,
      age: loginForm.age,
    });
  };

  const handleUpdate = () => {
    dispatch(updateUserInfo(editForm));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="user-demo">
      <h3>用户管理示例</h3>

      <div className="user-card">
        <div className="user-avatar">
          {userInfo.avatar ? (
            <img src={userInfo.avatar} alt="Avatar" />
          ) : (
            <div className="avatar-placeholder">{userInfo.name.charAt(0)}</div>
          )}
        </div>
        <div className="user-info">
          <div className="user-name">{userInfo.name}</div>
          <div className="user-email">{userInfo.email}</div>
          <div className="user-age">{userInfo.age} 岁</div>
          <div className={`user-status ${isLoggedIn ? 'logged-in' : 'logged-out'}`}>
            {isLoggedIn ? '已登录' : '未登录'}
          </div>
        </div>
      </div>

      <div className="user-actions">
        {isLoggedIn ? (
          <>
            <div className="edit-section">
              <h4>更新信息</h4>
              <div className="form-group">
                <label>姓名：</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>邮箱：</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>年龄：</label>
                <input
                  type="number"
                  value={editForm.age}
                  onChange={(e) => setEditForm({ ...editForm, age: Number(e.target.value) })}
                  className="form-input"
                />
              </div>
              <button onClick={handleUpdate} className="btn btn-update">
                更新信息
              </button>
            </div>

            <button onClick={handleLogout} className="btn btn-logout">
              退出登录
            </button>
          </>
        ) : (
          <>
            <div className="login-section">
              <h4>登录表单</h4>
              <div className="form-group">
                <label>姓名：</label>
                <input
                  type="text"
                  value={loginForm.name}
                  onChange={(e) => setLoginForm({ ...loginForm, name: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>邮箱：</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>年龄：</label>
                <input
                  type="number"
                  value={loginForm.age}
                  onChange={(e) => setLoginForm({ ...loginForm, age: Number(e.target.value) })}
                  className="form-input"
                />
              </div>
              <button onClick={handleLogin} className="btn btn-login">
                登录
              </button>
            </div>
          </>
        )}
      </div>

      <div className="settings-section">
        <h4>设置</h4>
        <div className="setting-item">
          <label>主题：</label>
          <div className="theme-toggle">
            <button
              onClick={() => dispatch(setTheme('light'))}
              className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
            >
              浅色
            </button>
            <button
              onClick={() => dispatch(setTheme('dark'))}
              className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            >
              深色
            </button>
          </div>
        </div>
        <div className="setting-item">
          <label>语言：</label>
          <div className="language-toggle">
            <button
              onClick={() => dispatch(setLanguage('zh'))}
              className={`lang-btn ${language === 'zh' ? 'active' : ''}`}
            >
              中文
            </button>
            <button
              onClick={() => dispatch(setLanguage('en'))}
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDemo;
