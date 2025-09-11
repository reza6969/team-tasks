"use client"

import { TaskCard } from "./TaskCard"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { TaskDialog } from "./TaskDialog"
import { TaskFormValues } from "@/lib/zod-schemas"
import { Task } from "@/lib/tasks"

interface KanbanBoardProps {
  tasks: Task[]
  onAssigneeChange?: (taskId: string, userId: string) => void
  onTaskCreate?: (task: TaskFormValues) => Promise<void>
  onTaskUpdate?: (task: Task) => void
}

export function KanbanBoard({ tasks, onAssigneeChange, onTaskCreate, onTaskUpdate }: KanbanBoardProps) {
  const [open, setOpen] = useState(false)
  
  const statusColumns = [
    { title: "Todo", status: "todo" },
    { title: "In Progress", status: "in-progress" },
    { title: "Done", status: "done" },
  ] as const

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={() => setOpen(true)}>New Task</Button>
      </div>
      <TaskDialog open={open} onOpenChange={setOpen} onSubmit={onTaskCreate} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statusColumns.map((column) => (
          <div key={column.status} className="p-4 bg-muted rounded-lg">
            <h2 className="text-xl font-semibold mb-4">{column.title}</h2>
            <div className="space-y-4">
              {tasks
                .filter((task) => task.status === column.status)
                .map((task) => (
                  <TaskCard 
                    key={task.id} 
                    task={task}
                    onAssigneeChange={onAssigneeChange}
                    onTaskUpdate={onTaskUpdate}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 