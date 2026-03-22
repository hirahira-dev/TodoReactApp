import { useEffect, useState } from 'react';
import './App.css';

interface TodoItem {
    id: number;
    title: string;
    isCompleted: boolean;
}

function App() {
    // Todo 一覧を保持する state
    const [todos, setTodos] = useState<TodoItem[]>();

    // 入力欄の値を保持する state
    const [newTitle, setNewTitle] = useState('');

    useEffect(() => {
        // 画面の初回表示時に Todo 一覧を取得する
        populateTodoData();
    }, []);

    const contents = todos === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started.</em></p>
        : <div>
            <div className="todo-form">
                <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="やることを入力"
                    className="todo-input"
                />
                <button onClick={addTodo} className="add-button">追加</button>
            </div>

            <ul className="todo-list">
                {todos.map(todo =>
                    <li key={todo.id} className="todo-item">
                        <span className={`todo-text ${todo.isCompleted ? 'completed' : ''}`}>
                            {todo.title}
                        </span>

                        {!todo.isCompleted &&
                            <button
                                onClick={() => completeTodo(todo.id)}
                                className="complete-button">
                                完了
                            </button>
                        }
                    </li>
                )}
            </ul>
        </div>;

    return (
        <div className="container">
            <h1 className="page-title">Todo App</h1>
            <p className="description">
                ASP.NET Core Web API と React を使ったシンプルな Todo アプリです。
            </p>
            {contents}
        </div>
    );

    async function populateTodoData() {
        // Todo 一覧を取得する
        const response = await fetch('/api/todo');

        if (response.ok) {
            const data = await response.json();
            setTodos(data);
        }
    }

    async function addTodo() {
        if (!newTitle.trim()) {
            return;
        }

        // 入力されたタイトルを API に送信して Todo を追加する
        const response = await fetch('/api/todo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: newTitle })
        });

        if (response.ok) {
            setNewTitle('');
            await populateTodoData();
        }
    }

    async function completeTodo(id: number) {
        // 指定した Todo を完了状態に更新する
        const response = await fetch(`/api/todo/${id}/complete`, {
            method: 'PUT'
        });

        if (response.ok) {
            await populateTodoData();
        }
    }
}

export default App;