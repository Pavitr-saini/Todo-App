import React from 'react'
import { useState } from 'react';
import { useTodo } from '../Context/TodoContext';
function TodoForm() {
const [todo, setTodo] = useState([])
const {addTodo} = useTodo();
const Add = (e) => {
    e.preventDefault();
    if(!todo) return
    addTodo({todo, completed: false});
    setTodo("");
}

    return (
        <form onSubmit={Add} className="flex w-full shadow-[0_4px_16px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-300">
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full bg-white/5 border-none outline-none text-white px-5 py-3.5 placeholder:text-gray-400 backdrop-blur-md transition-all duration-300 focus:bg-white/10"
                value={todo}
                onChange={(e)=>{setTodo(e.target.value)}}
            />
            <button type="submit" className="px-6 py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shrink-0 hover:from-purple-400 hover:to-pink-400 transition-all duration-300 active:scale-95 shadow-md">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

