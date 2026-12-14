import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function AddTodo({ todos, setTodos }) {
  // let [task, setTask] = useState("");
  let Task = useRef();
  let navigate = useNavigate()
  function submit() {
    const taskvalue = Task.current.value;
    // setTask();
    if (taskvalue != "") {
      const newData = {
        id: 1,
        task: taskvalue
      };
      // console.log(task)
      setTodos(() => [...todos, newData]);
      // console.log(todos)
      // setTask("");
      navigate("/TodoList")
    }
  }
  return (
    <>
      <h2>Add New Task</h2>
      <div id='output'>
        <form action="">
          <input type="text" name="AddTask" ref={Task} placeholder="Add task" />
          <button type="button" onClick={submit}>Add Task</button>
        </form>

        {/* <h2>Task : {task}</h2> */}
      </div>
    </>
  )
}
