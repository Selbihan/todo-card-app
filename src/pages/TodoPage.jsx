import React, { useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import { CheckCircle2, Circle } from 'lucide-react';

const TodoPage = () => {
  // useState: Todo listesini tutar
  const [todos, setTodos] = useState([]);
  
  // Filtre durumu: 'all', 'active', veya 'completed'
  const [filter, setFilter] = useState('all');
  
  // Düzenlenen todo'yu tutar
  const [editingTodo, setEditingTodo] = useState(null);

  /**
   * useEffect: Component ilk yüklendiğinde çalışır
   * Local storage'dan kaydedilmiş todo'ları yükler
   */
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  /**
   * useEffect: Todo değiştiğinde local storage'a kaydeder
   */
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  /**
   * Yeni todo ekler veya mevcut todo'yu günceller
   */
  const addTodo = (text) => {
    if (editingTodo) {
      // Düzenleme modu - mevcut todo'yu güncelle
      setTodos(
        todos.map((todo) =>
          todo.id === editingTodo.id ? { ...todo, text: text } : todo
        )
      );
      setEditingTodo(null); // Düzenleme modundan çık
    } else {
      // Yeni todo ekleme
      const newTodo = {
        id: Date.now(), // Benzersiz ID için zaman damgası kullanıyoruz
        text: text,
        completed: false,
      };
      setTodos([newTodo, ...todos]); // Yeni todo'yu listenin başına ekle
    }
  };

  /**
   * Todo'yu düzenleme moduna alır
   */
  const editTodo = (todo) => {
    setEditingTodo(todo);
  };

  /**
   * Düzenleme modundan çıkar
   */
  const cancelEdit = () => {
    setEditingTodo(null);
  };

  /**
   * Todo'yu tamamlanmış/tamamlanmamış olarak işaretler
   */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Todo'yu siler
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /**
   * Filtreye göre todo'ları gösterir
   */
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }
    return todos; // 'all'
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <>
      {}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* Arka plan animasyonlu desenler */
        body::before {
          content: '';
          position: fixed;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: 
            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%);
          animation: float 20s ease-in-out infinite;
          pointer-events: none;
          z-index: 1;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        .todo-page {
          position: relative;
          z-index: 2;
          max-width: 650px;
          margin: 0 auto;
          padding: 40px 20px;
          min-height: 100vh;
        }

        /* Başlık */
        .header {
          text-align: center;
          margin-bottom: 40px;
          animation: slideDown 0.6s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .header h1 {
          font-family: 'Syne', sans-serif;
          font-size: 3.5rem;
          font-weight: 800;
          color: white;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }

        .header p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.1rem;
          font-weight: 500;
        }

        /* Stats kartları */
        .stats {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          animation: fadeIn 0.8s ease-out 0.2s both;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stat-card {
          flex: 1;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: white;
          font-family: 'Syne', sans-serif;
        }

        .stat-label {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
          margin-top: 4px;
          font-weight: 500;
        }

        /* Form container */
        .form-container {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          animation: fadeIn 0.8s ease-out 0.3s both;
        }

        /* Todo Form */
        .todo-form {
          width: 100%;
        }

        .input-wrapper {
          display: flex;
          gap: 12px;
        }

        .todo-input {
          flex: 1;
          padding: 16px 20px;
          border: 2px solid transparent;
          border-radius: 16px;
          font-size: 1rem;
          font-family: 'DM Sans', sans-serif;
          background: #f8f9fa;
          transition: all 0.3s ease;
          outline: none;
        }

        .todo-input:focus {
          border-color: #667eea;
          background: white;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        }

        .todo-input::placeholder {
          color: #adb5bd;
        }

        .add-button {
          padding: 16px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 16px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 56px;
        }

        .add-button:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .add-button:active {
          transform: scale(0.95);
        }

        /* Filtreler */
        .filters {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 8px;
          border-radius: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          animation: fadeIn 0.8s ease-out 0.4s both;
        }

        .filter-button {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 14px;
          background: transparent;
          color: #495057;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: 'DM Sans', sans-serif;
        }

        .filter-button:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
        }

        .filter-button.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        /* Todo List */
        .todo-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .todo-item {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 20px 24px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          animation: slideIn 0.4s ease-out both;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .todo-item:hover {
          transform: translateX(4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-color: rgba(102, 126, 234, 0.3);
        }

        .todo-content {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
        }

        .check-button {
          width: 28px;
          height: 28px;
          border-radius: 10px;
          border: 2.5px solid #dee2e6;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .check-button:hover {
          border-color: #667eea;
          background: rgba(102, 126, 234, 0.05);
        }

        .check-button.checked {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: transparent;
          color: white;
        }

        .todo-text {
          font-size: 1.05rem;
          color: #212529;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .todo-text.completed {
          color: #adb5bd;
          text-decoration: line-through;
          opacity: 0.6;
        }

        .edit-button {
          padding: 10px;
          background: transparent;
          border: none;
          color: #adb5bd;
          cursor: pointer;
          border-radius: 10px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .edit-button:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
          transform: scale(1.1);
        }

        .delete-button {
          padding: 10px;
          background: transparent;
          border: none;
          color: #adb5bd;
          cursor: pointer;
          border-radius: 10px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-button:hover {
          background: #fee;
          color: #e74c3c;
          transform: scale(1.1);
        }

        /* Boş durum */
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          animation: fadeIn 0.8s ease-out 0.5s both;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .empty-state h3 {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem;
          color: #495057;
          margin-bottom: 10px;
        }

        .empty-state p {
          color: #adb5bd;
          font-size: 1rem;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .header h1 {
            font-size: 2.5rem;
          }
          
          .stats {
            flex-direction: column;
          }
          
          .stat-card {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .stat-value {
            font-size: 1.8rem;
          }
        }
      `}</style>

      {}
      <div className="todo-page">
        {}
        <div className="header">
          <h1>Yapılacaklar</h1>
          <p>Görevlerinizi organize edin ve takip edin</p>
        </div>

        {}
        <div className="stats">
          <div className="stat-card">
            <div className="stat-value">{todos.length}</div>
            <div className="stat-label">Toplam Görev</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{activeCount}</div>
            <div className="stat-label">Aktif</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{completedCount}</div>
            <div className="stat-label">Tamamlanan</div>
          </div>
        </div>

        {}
        <div className="form-container">
          <TodoForm 
            onAdd={addTodo} 
            editingTodo={editingTodo}
            onCancel={cancelEdit}
          />
        </div>

        {}
        <div className="filters">
          <button
            className={`filter-button ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tümü
          </button>
          <button
            className={`filter-button ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Aktif
          </button>
          <button
            className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Tamamlanan
          </button>
        </div>

        {}
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              {filter === 'completed' ? '🎉' : '📝'}
            </div>
            <h3>
              {filter === 'completed'
                ? 'Henüz tamamlanan görev yok'
                : filter === 'active'
                ? 'Aktif görev yok'
                : 'Henüz görev eklenmedi'}
            </h3>
            <p>
              {filter === 'all'
                ? 'Yukarıdaki formu kullanarak yeni görev ekleyebilirsiniz'
                : 'Farklı bir filtre seçin veya yeni görev ekleyin'}
            </p>
          </div>
        ) : (
          <div className="todo-list">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TodoPage;