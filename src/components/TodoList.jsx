import React from 'react'
import {  useNavigate } from 'react-router-dom';
export default function TodoList({ todos, setTodos }) {
  const navigate = useNavigate();
  let task;
  function show() {
    showdata = {
      id: 1,
      task: task
    }
  }
  return (
    <>
      <h2>My Todo List</h2>
      <table className='output'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Detail</th>
            <th colSpan={2}>Action</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => {
            return (
              <tr key={todo.id}>
                <td>{todo.task}</td>
                <td><button type="button" onClick={()=>{navigate(`/tododetails/${todo.id}`)}}>Details</button></td>
                <td><button type="button" onClick={() => {
                  setTodos(
                    todos.filter((todo1) => todo1.id != todo.id)
                  );
                }}>Delete</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}