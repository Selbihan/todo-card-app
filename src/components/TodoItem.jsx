import React from 'react';
import { Check, Trash2 } from 'lucide-react';

/**
 * TodoItem - Her bir todo öğesini gösterir
 * 
 * Props (dışarıdan gelen veriler):
 * - todo: Todo nesnesi (id, text, completed bilgilerini içerir)
 * - onToggle: Todo tamamlandı işaretlendiğinde çağrılır
 * - onDelete: Todo silindiğinde çağrılır
 */
const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div 
      className="todo-item"
      style={{
        animationDelay: `${Math.random() * 0.2}s`
      }}
    >
      {/* Sol taraf - Checkbox ve metin */}
      <div className="todo-content">
        {/* Tamamlanma butonu */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`check-button ${todo.completed ? 'checked' : ''}`}
          aria-label="Tamamlandı olarak işaretle"
        >
          {todo.completed && <Check size={16} strokeWidth={3} />}
        </button>
        
        {/* Todo metni */}
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </span>
      </div>
      
      {/* Sil butonu */}
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button"
        aria-label="Sil"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TodoItem;