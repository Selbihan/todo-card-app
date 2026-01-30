import React from 'react';
import { Check, Trash2, Edit2 } from 'lucide-react';

/**
 * TodoItem - Her bir todo öğesini gösterir
 */
const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  return (
    <div 
      className="todo-item"
      style={{
        animationDelay: `${Math.random() * 0.2}s`
      }}
    >
      {}
      <div className="todo-content">
        {}
        <button
          onClick={() => onToggle(todo.id)}
          className={`check-button ${todo.completed ? 'checked' : ''}`}
          aria-label="Tamamlandı olarak işaretle"
        >
          {todo.completed && <Check size={16} strokeWidth={3} />}
        </button>
        
        {}
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </span>
      </div>
      
      {/* Sağ taraf - Düzenle ve Sil butonları */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {/* Düzenle butonu */}
        <button
          onClick={() => onEdit(todo)}
          className="edit-button"
          aria-label="Düzenle"
          title="Düzenle"
        >
          <Edit2 size={18} />
        </button>
        
        {/* Sil butonu */}
        <button
          onClick={() => onDelete(todo.id)}
          className="delete-button"
          aria-label="Sil"
          title="Sil"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;