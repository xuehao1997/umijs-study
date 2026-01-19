import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../../../store';
import CounterDemo from './CounterDemo';
import TodoDemo from './TodoDemo';
import UserDemo from './UserDemo';
import './index.less';

const ReduxDemo: React.FC = () => {
  return (
    <Provider store={store}>
      <div className="redux-demo-container">
        <div className="demo-header">
          <h1>Redux 使用示例</h1>
          <p>使用 Redux Toolkit 和 React-Redux 实现状态管理</p>
        </div>

        <div className="demo-description">
          <h2>功能说明</h2>
          <ul>
            <li>使用 Redux Toolkit 的 createSlice 创建 reducer 和 action</li>
            <li>使用 configureStore 创建 Redux store</li>
            <li>使用 useSelector 读取状态，使用 useDispatch 分发 action</li>
            <li>实现计数器、待办事项、用户管理三个示例</li>
            <li>支持异步操作、状态持久化等高级特性</li>
          </ul>
        </div>

        <div className="demo-grid">
          <div className="demo-card">
            <CounterDemo />
          </div>

          <div className="demo-card">
            <TodoDemo />
          </div>

          <div className="demo-card">
            <UserDemo />
          </div>
        </div>
      </div>
    </Provider>
  );
};

export default ReduxDemo;
