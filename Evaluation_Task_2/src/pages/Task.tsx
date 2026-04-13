import React from 'react'

function Task(id) {

    const tasks=localStorage.getItem("task")
    const task=tasks.filter((t)=>t.id===id)

  return (
    <div><h2>{task.task}</h2></div>
  )
}

export default Task