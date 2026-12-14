import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import About from "./components/About"
import AddTodo from "./components/AddTodo"
import Home from "./components/Home"
import TodoDetails from "./components/TodoDetails"
import TodoList from "./components/TodoList"
import './App.css'
import { useState } from "react"
function App() {
  const sample = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Practice React Router" },
    { id: 3, task: "Build a Todo App" },
    { id: 4, task: "Deploy the Todo App" },
    { id: 5, task: "Test the Todo App" }
  ];
  const [todos, setTodos] = useState(sample);
  return (
    <>
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/todolist" className="nav-link">TodoList</Link>
          <Link to="/addtodo" className="nav-link">AddTodo</Link>
          <Link to="/tododetails/101" className="nav-link">TodoDetails</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/todolist" element={<TodoList todos={todos} setTodos={setTodos}/>}></Route>
          <Route path="/addtodo" element={<AddTodo todos={todos} setTodos={setTodos}/>}></Route>
          <Route path="/tododetails/:id" element={<TodoDetails todos={todos} />}></Route>
          <Route path="/about" element={<About />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
