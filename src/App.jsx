import  React from 'react'
import { TodoProvider } from './Context/Index';
import { useState } from 'react'; 
import { useEffect } from 'react';
import TodoForm from './Components/TodoForm';
import TodoItem from './Components/TodoList';
function App() {
    const [todos, setTodos] = useState([])
   const addTodo = (todo) => {
    setTodos((prev)=>[{id: Date.now() ,...todo},...prev])
   }
    const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo)=>(prevTodo.id === id ? todo : prevTodo)))}
    const deleteTodo = (id) => {
      setTodos((prev)=>prev.filter((todo) =>todo.id != id))
    }
    const toggleComplete = (id) => {
      setTodos((prev)=> prev.map((prevTodo)=> prevTodo.id === id ?{...prevTodo , completed: !prevTodo.completed} :prevTodo))
    }
    useEffect(() => {
     const todos =  JSON.parse(localStorage.getItem("todos"))
      if(todos && todos.length >0){
        setTodos(todos)
      }
    }, [])
    useEffect(() => {
      localStorage.setItem("todos",JSON.stringify(todos))
    }, [todos])
    
  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="min-h-screen py-10 px-4 sm:py-16 bg-gradient-to-br from-[#1b1031] via-[#2f1b55] to-[#120b22] animate-gradient flex items-start justify-center text-white">
        <div className="w-full max-w-3xl w-11/12 mx-auto backdrop-blur-xl bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] rounded-3xl p-6 sm:p-10 transition-all duration-300 relative overflow-hidden">
          {/* Subtle Decorative glow effect inside card */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none rounded-3xl"></div>
          
          <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 text-center mb-10 tracking-tight drop-shadow-sm">
            Manage Your Todos
          </h1>
          <div className="mb-8 relative z-10">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-4 relative z-10">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo)=>(
              <div key={todo.id}
              className='w-full'>
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
