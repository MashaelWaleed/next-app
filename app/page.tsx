"use client"

import { useQuery } from "convex/react"
import { api } from "../convex/_generated/api"

export default function Page() {
  const tasks = useQuery(api.tasks.getAllTasks);
  return (
    <>
      <h1>All tasks in db</h1>
      {tasks?.map((task ) => (
        <div key={task._id}>
          <h2>{task.text} :</h2>
          <p>{task.isCompleted ? "Completed" : "Not completed"}</p>
          <hr />
        </div>
      ))}
    </>
  )
}
