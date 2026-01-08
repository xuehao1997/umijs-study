import React from 'react';
import { AppProvider } from './context.tsx';
import './index.less';
import ParentComponent from './ParentComponent';

const ContextDemo: React.FC = () => {
  return (
    <div className="context-demo-container">
      <div className="demo-header">
        <h1>跨组件数据传递示例</h1>
        <p>使用 useContext 和 useReducer 实现祖孙组件间的数据共享</p>
      </div>

      <div className="demo-description">
        <h2>功能说明</h2>
        <ul>
          <li>使用 createContext 创建全局上下文，实现跨组件数据共享</li>
          <li>
            使用 useReducer 管理复杂的状态逻辑，包括计数器、消息和用户信息
          </li>
          <li>
            父组件、子组件、孙组件都可以通过 useAppContext 访问和修改全局状态
          </li>
          <li>无需通过 props 层层传递数据，简化了组件间的通信</li>
          <li>每个组件都有自己的控制面板，可以独立触发状态更新</li>
        </ul>
      </div>

      <AppProvider>
        <ParentComponent />
      </AppProvider>
    </div>
  );
};

export default ContextDemo;
