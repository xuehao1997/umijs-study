import React from 'react';
import { useAppContext } from './context.tsx';

const GrandChildComponent: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleTripleIncrement = () => {
    dispatch({ type: 'INCREMENT' });
    dispatch({ type: 'INCREMENT' });
    dispatch({ type: 'INCREMENT' });
  };

  const handleSetGreeting = () => {
    const greetings = [
      '你好，世界！',
      'Hello, World!',
      'Bonjour le monde!',
      'Hola mundo!',
    ];
    const randomGreeting =
      greetings[Math.floor(Math.random() * greetings.length)];
    dispatch({ type: 'SET_MESSAGE', payload: randomGreeting });
  };

  const handleUpdateAge = () => {
    const newAge = state.userInfo.age + 1;
    dispatch({ type: 'UPDATE_USER', payload: { age: newAge } });
  };

  return (
    <div className="grandchild-component">
      <h4>孙组件</h4>
      <div className="grandchild-state-display">
        <p>
          <strong>计数器值：</strong>
          <span className="grandchild-count">{state.count}</span>
        </p>
        <p>
          <strong>用户姓名：</strong>
          <span className="grandchild-name">{state.userInfo.name}</span>
        </p>
        <p>
          <strong>用户年龄：</strong>
          <span className="grandchild-age">{state.userInfo.age}岁</span>
        </p>
        <p>
          <strong>当前消息：</strong>
          <span className="grandchild-message">{state.message}</span>
        </p>
      </div>

      <div className="grandchild-control-panel">
        <h5>孙组件控制</h5>
        <div className="grandchild-buttons">
          <button
            onClick={handleTripleIncrement}
            className="btn btn-triple"
            type="button"
          >
            三倍增加计数
          </button>
          <button
            onClick={handleSetGreeting}
            className="btn btn-greeting"
            type="button"
          >
            随机问候语
          </button>
          <button
            onClick={handleUpdateAge}
            className="btn btn-age"
            type="button"
          >
            增加年龄
          </button>
        </div>
      </div>

      <div className="grandchild-info">
        <p className="info-text">
          孙组件通过 useAppContext 直接访问全局状态， 无需通过 props
          层层传递数据
        </p>
      </div>
    </div>
  );
};

export default GrandChildComponent;
