// import React, { useState } from "react";
// import './Todolist.css';
// import './Input/Input';


// function Todolist() {
//     const [task, setTask] = useState('');
//     const [todos, setTodos] = useState([]);

//     const handleAdd = () => {
//         if (task.trim()) {
//             setTodos([...todos, { id: Date.now(), text: task, done: false }]);
//             setTask('');
//         }
//     };
   
//   const handleDelete = (id) => {
//     setTodos(todos.filter(todo => todo.id !== id));
//   };

//   const handleToggle = (id) => {
//     setTodos(
//       todos.map(todo =>
//         todo.id === id ? { ...todo, done: !todo.done } : todo
//       )
//     );
//   };

//     return (
//         <div className="todo">
//             <h1>Todo-list</h1>

//             <input value={task} onChange={(e) => setTask(e.target.value)}
//             placeholder="Enter a task"/>

//             <button onClick={handleAdd}>Add</button>

//             <ul>
//                 {todos.map(todo => (
//                     <li key={todo.id} style={{textDecoration: todo.done ? 'line-through' : 'none'}}>
//                         <span onclick={() => handleToggle(todo.text)}></span>
//                         <button onClick={() => handleDelete(todo.id)}>Delete</button>


//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// }
// export default Todolist;