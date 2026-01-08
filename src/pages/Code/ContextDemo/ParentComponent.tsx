import React from 'react';
import ChildComponent from './ChildComponent';
import { useAppContext } from './context.tsx';
import './index.less';

const ParentComponent: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleIncrement = () => {
    dispatch({ type: 'INCREMENT' });
  };

  const handleDecrement = () => {
    dispatch({ type: 'DECREMENT' });
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
  };

  const handleUpdateMessage = () => {
    const newMessage = `消息更新于 ${new Date().toLocaleTimeString()}`;
    dispatch({ type: 'SET_MESSAGE', payload: newMessage });
  };

  const handleUpdateUser = () => {
    const names = ['张三', '李四', '王五', '赵六'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomAge = Math.floor(Math.random() * 30) + 20;
    dispatch({
      type: 'UPDATE_USER',
      payload: { name: randomName, age: randomAge },
    });
  };

  return (
    <div className="parent-component">
      <h2>父组件</h2>
      <div className="state-display">
        <h3>全局状态展示</h3>
        <div className="state-item">
          <label>计数器：</label>
          <span className="count-value">{state.count}</span>
        </div>
        <div className="state-item">
          <label>消息：</label>
          <span className="message-value">{state.message}</span>
        </div>
        <div className="state-item">
          <label>用户信息：</label>
          <span className="user-value">
            {state.userInfo.name} ({state.userInfo.age}岁)
          </span>
        </div>
      </div>

      <div className="control-panel">
        <h3>父组件控制面板</h3>
        <div className="button-group">
          <button
            onClick={handleIncrement}
            className="btn btn-increment"
            type="button"
          >
            增加计数
          </button>
          <button
            onClick={handleDecrement}
            className="btn btn-decrement"
            type="button"
          >
            减少计数
          </button>
          <button onClick={handleReset} className="btn btn-reset" type="button">
            重置状态
          </button>
        </div>
        <div className="button-group">
          <button
            onClick={handleUpdateMessage}
            className="btn btn-message"
            type="button"
          >
            更新消息
          </button>
          <button
            onClick={handleUpdateUser}
            className="btn btn-user"
            type="button"
          >
            更新用户
          </button>
        </div>
      </div>

      <div className="child-container">
        <ChildComponent />
      </div>
    </div>
  );
};

export default ParentComponent;
