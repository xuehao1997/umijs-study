import React from 'react';
import { useAppContext } from './context';
import GrandChildComponent from './GrandChildComponent';

const ChildComponent: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const handleDoubleIncrement = () => {
    dispatch({ type: 'INCREMENT' });
    dispatch({ type: 'INCREMENT' });
  };

  const handleSetCustomMessage = () => {
    const messages = [
      '子组件的消息',
      '来自子组件的问候',
      '子组件正在工作',
      '跨组件通信成功！',
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    dispatch({ type: 'SET_MESSAGE', payload: randomMessage });
  };

  return (
    <div className="child-component">
      <h3>子组件</h3>
      <div className="child-state-display">
        <p>
          <strong>当前计数：</strong>
          <span className="count-badge">{state.count}</span>
        </p>
        <p>
          <strong>当前消息：</strong>
          <span className="message-badge">{state.message}</span>
        </p>
      </div>

      <div className="child-control-panel">
        <h4>子组件控制</h4>
        <button
          onClick={handleDoubleIncrement}
          className="btn btn-double"
          type="button"
        >
          双倍增加计数
        </button>
        <button
          onClick={handleSetCustomMessage}
          className="btn btn-custom"
          type="button"
        >
          设置自定义消息
        </button>
      </div>

      <div className="grandchild-container">
        <GrandChildComponent />
      </div>
    </div>
  );
};

export default ChildComponent;
