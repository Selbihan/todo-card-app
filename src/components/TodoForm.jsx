import React, { useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * TodoForm - Yeni todo eklemek için kullanılan form
 */
const TodoForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState('');

  /**
   * Form gönderildiğinde çalışır
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller
    
    // Boş değeri kontrolü
    if (inputValue.trim() === '') return;
    
    // Yeni todo'yu ekle
    onAdd(inputValue);
    
    // Input'u temizle
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="input-wrapper">
        {}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Yeni bir görev ekle..."
          className="todo-input"
        />
        
        {}
        <button 
          type="submit" 
          className="add-button"
          aria-label="Ekle"
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
};

export default TodoForm;