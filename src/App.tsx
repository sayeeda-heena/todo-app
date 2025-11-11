import React, { useEffect, useState } from 'react'
import {motion, AnimatePresence} from 'framer-motion';
import './index.css'

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const App: React.FC = () => {
  const [inputValue, setInputValue ] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError ] = useState<boolean>(false);

  // Load from localStorage when app starts
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if(savedTodos) {
      try{
        setTodos(JSON.parse(savedTodos));
      }catch(err) {
        console.error("Failed to parse todos from localStorage", err);
        localStorage.removeItem("todos");
      }
    }
  },[]);

  // Save to localStorage whenever todos change
   useEffect(() => {
    if(todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }else{
      localStorage.removeItem("todos");  // Keep it clean when empty
    }
   },[todos]);
     
   //Add or Edit a todo
   const addOrEdit = () => {
    if(inputValue.trim() === ""){
      // Trigger shake animation 
      setError(true);
      setTimeout(() => setError(false),2000);
      return;
    } else if (editId !== null) {
      setTodos(
        todos.map((todo) => 
        todo.id === editId ? {...todo, text: inputValue.trim()} : todo
      )
      );
      setEditId(null);
    }else {
      // add new
      const newTodo: Todo = {id: Date.now(), text: inputValue.trim(), done: false };
      setTodos([newTodo, ...todos]);
      
    };
    setInputValue("");
   }
    //handle Edit 
   const editTodo = (id: number) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (todoToEdit) {
      setEditId(id);
      setInputValue(todoToEdit.text);
      }
  }
      
   const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) => 
      todo.id === id ? {...todo, done: !todo.done} : todo));
   }

   const deleteTodo = (id: number) => {
    setTodos (
      todos.filter((todo) => todo.id !== id));
   };

    return (
    <div className='min-h-screen w-full bg-linear-to-br from-indigo-300 via-pink-400 to-purple-300 flex justify-center items-center p-4 '>
      <motion.div 
      initial= {{opacity: 0, y: 50}}
      animate = {{opacity: 1, y: 0}}
      transition={{duration: 0.5}}
      className='bg-white/20 backdrop-blur-lg border border-white/30 p-8 rounded-2xl shadow-2xl w-full max-w-md'>
      <h1 className='text-3xl font-bold text-purple-900 mb-6 mr-4 text-center '><span>📖🖊️</span>ToDo App</h1>
      
      <motion.div
      animate = {error ? {x: [-8,8,-6,6,0]} : {}}
      transition={{duration: 0.4}}
      className='flex mb-6 gap-2'>
      
      <input type="text"
        value = {inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)} 
        placeholder='Add a new todo'
        className={`flex-1 px-4 py-3 rounded-xl bg-white/80 border:none focus:outline-none focus:ring-2 text-gray-800 placeholder:text-gray-500 
        ${error ? "ring-2 ring-red-500" : "focus:ring-pink-400"}`}/>

        <motion.button
        whileTap={{scale: 0.95}}
        onClick={addOrEdit}
        transition={{duration: 0.4}}
        className={`${editId ? "bg-green-500 hover:bg-green-600" : "bg-indigo-600 hover:bg-indigo-700"} text-white px-4 py-2 rounded-lg tranistion-all`}>
        {editId ? "Update" : "Add"}
        </motion.button>
        </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p
          initial = {{opacity: 0, y: -10}}
          animate= {{ opacity: 1, y: 0}}
          exit={{opacity: 0, y: -10}}
          transition={{duration: 0.6}}
          className='text-red-500 text-sm mb-4 text-center'>
            Please type something before adding a todo.
            </motion.p>
        )}
        </AnimatePresence>

        {/* Todo List */}
      <ul className='space-y-3 max-h-80 overflow-y-auto pr-1'>
      <AnimatePresence>
        {todos.length === 0 && (
          <motion.p
          initial={{opacity:0}}
          animate={{opacity: 1}}
          className='text-white/80 text-center'>
            No task yet. Add one above!</motion.p>
        )}

        {todos.map((todo) => (
          <motion.li
          key={todo.id}
          initial={{opacity:0, y: 10}}
          animate={{opacity:1, y: 0}}
          exit={{opacity:0, y:10}}
         transition ={{duration:0.2}}
         className='flex justify-between items-center bg-white/20 px-4 py-3 rounded-xl shadow-md'>
         
         <span onClick={() => toggleTodo(todo.id)}
          className={`flex-1 text-left cursor-pointer 
          ${todo.done ? "line-through text-gray-400" : "text-white font-medium"}`}>{todo.text}</span>
          
          <motion.button
          whileHover={{scale:1.1}}
          whileTap={{scale: 0.9}}
          onClick={() => editTodo(todo.id)}
          className='text-sm bg-green-400 cursor-pointer text-white px-2 py-1 rounded-lg'>
                Edit
          </motion.button>
           
           <motion.button 
          whileHover={{scale: 1.1}}
          whileTap={{scale: 0.9}}
          onClick = {() => deleteTodo(todo.id)}
          className='ml-3 text-semibold font-semibold'>
               ❌
          </motion.button>
          </motion.li>
        ))}
 
      </AnimatePresence>
    </ul>
      </motion.div>
   </div>

   )
  }



export default App
