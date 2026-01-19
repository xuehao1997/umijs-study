import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
  undo,
} from '../../../slices/counterSlice';

const CounterDemo: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { value, history } = useSelector((state: RootState) => state.counter);
  const [amount, setAmount] = useState(5);

  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(amount));
  };

  return (
    <div className="counter-demo">
      <h3>计数器示例</h3>
      <div className="counter-display">
        <div className="counter-value">{value}</div>
        <div className="counter-label">当前值</div>
      </div>

      <div className="counter-controls">
        <div className="button-group">
          <button onClick={() => dispatch(decrement())} className="btn btn-decrement">
            -1
          </button>
          <button onClick={() => dispatch(increment())} className="btn btn-increment">
            +1
          </button>
        </div>

        <div className="amount-control">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="amount-input"
          />
          <button onClick={handleIncrementByAmount} className="btn btn-amount">
            增加指定值
          </button>
        </div>

        <div className="button-group">
          <button onClick={() => dispatch(undo())} className="btn btn-undo" disabled={history.length === 0}>
            撤销 ({history.length})
          </button>
          <button onClick={() => dispatch(reset())} className="btn btn-reset">
            重置
          </button>
        </div>
      </div>

      {history.length > 0 && (
        <div className="history-display">
          <h4>历史记录</h4>
          <div className="history-list">
            {history.slice(-5).map((val, index) => (
              <span key={index} className="history-item">
                {val}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CounterDemo;
