import React from 'react'
import { useState } from 'react';
import { useTodo } from '../Context/TodoContext';
function TodoItem({ todo }) {
const [isTodoEditable, setIsTodoEditable] = useState(false)
const [todoMsg, setTodoMsg] = useState(todo.todo)
   const {updateTodo, deleteTodo, toggleComplete} = useTodo();
   const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
   }
    const toggleCompleted = () => {
    toggleComplete(todo.id);
   }
    return (
        <div
            className={`flex items-center backdrop-blur-md rounded-2xl px-4 py-3 gap-x-4 shadow-lg transition-all duration-300 border-l-4 group ${todo.completed ? "bg-white/5 border-l-green-400/70 text-gray-400 shadow-none" : "bg-white/10 hover:bg-white/15 border-l-purple-400 border border-white/10 hover:border-white/20 hover:-translate-y-0.5"
                }`}
        >
            <div className="flex items-center justify-center">
                <input
                    type="checkbox"
                    className="w-5 h-5 cursor-pointer accent-purple-500 rounded-md outline-none transition-all duration-300 hover:scale-110"
                    checked={todo.completed}
                    onChange={toggleCompleted}
                />
            </div>
            <input
                type="text"
                className={`border outline-none w-full bg-transparent text-lg transition-all duration-300 font-medium ${isTodoEditable ? "border-purple-500/50 px-3 bg-black/20 rounded-xl py-1 md:py-1.5 shadow-inner text-white ring-1 ring-purple-500/30" : "border-transparent text-white"
                    } ${todo.completed ? "line-through text-gray-400 opacity-60 font-normal" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className={`inline-flex w-9 h-9 rounded-xl text-lg justify-center items-center shrink-0 transition-all duration-200 shadow-sm disabled:opacity-40 disabled:hover:scale-100 ${isTodoEditable ? "bg-green-500/80 hover:bg-green-400 text-white shadow-green-500/20" : "bg-white/10 hover:bg-white/20 text-white border border-white/10"} hover:scale-110 active:scale-95`}
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
                title={isTodoEditable ? "Save" : "Edit"}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-9 h-9 rounded-xl text-lg justify-center items-center bg-white/10 hover:bg-red-500/80 text-white border border-white/10 shrink-0 transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm"
                onClick={() => deleteTodo(todo.id)}
                title="Delete"
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;
