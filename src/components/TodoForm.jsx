import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';

/**
 * TodoForm - Yeni todo eklemek veya mevcut todo'yu düzenlemek için kullanılan form
 */
const TodoForm = ({ onAdd, editingTodo, onCancel }) => {
  const [inputValue, setInputValue] = useState('');

  /**
   * editingTodo değiştiğinde input'u güncelle
   */
  useEffect(() => {
    if (editingTodo) {
      setInputValue(editingTodo.text);
    } else {
      setInputValue('');
    }
  }, [editingTodo]);

  /**
   * Form gönderildiğinde çalışır
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller
    
    // Boş değeri kontrolü
    if (inputValue.trim() === '') return;
    
    // Yeni todo'yu ekle veya güncelle
    onAdd(inputValue);
    
    // Input'u temizle
    setInputValue('');
  };

  /**
   * İptal butonuna tıklandığında
   */
  const handleCancel = () => {
    setInputValue('');
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      {editingTodo && (
        <div style={{
          marginBottom: '12px',
          padding: '10px 16px',
          background: 'rgba(102, 126, 234, 0.1)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderLeft: '4px solid #667eea'
        }}>
          <span style={{ color: '#667eea', fontWeight: 600, fontSize: '0.9rem' }}>
            ✏️ Düzenleme Modu
          </span>
        </div>
      )}
      
      <div className="input-wrapper">
        {/* Input alanı */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={editingTodo ? "Görevi düzenle..." : "Yeni bir görev ekle..."}
          className="todo-input"
          autoFocus={editingTodo ? true : false}
        />
        
        {/* Ekle/Güncelle butonu */}
        <button 
          type="submit" 
          className="add-button"
          aria-label={editingTodo ? "Güncelle" : "Ekle"}
          title={editingTodo ? "Güncelle" : "Ekle"}
        >
          {editingTodo ? (
            <span style={{ fontSize: '1rem', fontWeight: 700 }}>✓</span>
          ) : (
            <Plus size={24} strokeWidth={2.5} />
          )}
        </button>
        
        {/* İptal butonu (sadece düzenleme modunda) */}
        {editingTodo && (
          <button 
            type="button"
            onClick={handleCancel}
            className="add-button"
            style={{ background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' }}
            aria-label="İptal"
            title="İptal"
          >
            <X size={24} strokeWidth={2.5} />
          </button>
        )}
      </div>
    </form>
  );
};

export default TodoForm;