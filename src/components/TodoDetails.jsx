
import React from 'react'
import { useParams } from 'react-router-dom'

export default function TodoDetails({ todos }) {

    const { id } = useParams();

    // Find todo using ID
    const todo = todos.find((item) => item.id === Number(id));

    if (!todo) {
        return <h2>Todo Not Found!</h2>;
    }

    return (
        <>
            <h2>Todo Details</h2>

            <div id="output">
                <h2>{todo.id}</h2>
                <h2>{todo.task}</h2>
            </div>
        </>
    )
}
