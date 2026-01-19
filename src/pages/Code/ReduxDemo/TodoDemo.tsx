import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
  clearCompleted,
  setFilter,
} from '../../../slices/todoSlice';
import { Todo } from '../../../slices/todoSlice';

const TodoDemo: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, filter } = useSelector((state: RootState) => state.todos);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  const filteredTodos = items.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch(addTodo(inputValue.trim()));
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const handleEditStart = (todo: Todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleEditSave = (id: number) => {
    if (editText.trim()) {
      dispatch(editTodo({ id, text: editText.trim() }));
    }
    setEditingId(null);
    setEditText('');
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditText('');
  };

  const activeCount = items.filter((item) => !item.completed).length;
  const completedCount = items.filter((item) => item.completed).length;

  return (
    <div className="todo-demo">
      <h3>待办事项示例</h3>

      <div className="todo-input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入新的待办事项..."
          className="todo-input"
        />
        <button onClick={handleAddTodo} className="btn btn-add">
          添加
        </button>
      </div>

      <div className="todo-filters">
        <button
          onClick={() => dispatch(setFilter('all'))}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          全部 ({items.length})
        </button>
        <button
          onClick={() => dispatch(setFilter('active'))}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          进行中 ({activeCount})
        </button>
        <button
          onClick={() => dispatch(setFilter('completed'))}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          已完成 ({completedCount})
        </button>
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">暂无待办事项</div>
        ) : (
          filteredTodos.map((todo) => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="todo-checkbox"
              />
              {editingId === todo.id ? (
                <div className="todo-edit">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleEditSave(todo.id)}
                    className="edit-input"
                    autoFocus
                  />
                  <button onClick={() => handleEditSave(todo.id)} className="btn btn-save">
                    保存
                  </button>
                  <button onClick={handleEditCancel} className="btn btn-cancel">
                    取消
                  </button>
                </div>
              ) : (
                <span className="todo-text" onClick={() => dispatch(toggleTodo(todo.id))}>
                  {todo.text}
                </span>
              )}
              <div className="todo-actions">
                {!todo.completed && (
                  <button onClick={() => handleEditStart(todo)} className="btn btn-edit">
                    编辑
                  </button>
                )}
                <button onClick={() => dispatch(deleteTodo(todo.id))} className="btn btn-delete">
                  删除
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {completedCount > 0 && (
        <div className="todo-footer">
          <button onClick={() => dispatch(clearCompleted())} className="btn btn-clear">
            清除已完成 ({completedCount})
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoDemo;
