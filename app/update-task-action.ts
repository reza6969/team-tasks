"use server"

import { taskFormSchema, TaskFormValues } from "@/lib/zod-schemas"
import { getTaskById, updateTask } from "@/lib/db/queries"

export async function updateTaskAction(id: number, formData: TaskFormValues) {
  const result = taskFormSchema.safeParse(formData)
  if (!result.success) {
    return {
      error: "Invalid task data",
      details: result.error.flatten().fieldErrors,
    }
  }

  try {
    const existing = await getTaskById(id)
    if (!existing) {
      return {
        error: "Task not found",
        details: { id: ["No task with the provided id exists."] },
      }
    }

    const { title, description, columnId } = result.data
    const updated = await updateTask(id, { title, description, columnId })
    if (!updated) {
      return { error: "Failed to update task", details: { id: ["Unknown reason"] } }
    }
    return { task: updated }
  } catch (error) {
    return {
      error: "Failed to update task",
      details: error instanceof Error ? error.message : "Unknown error",
    }
  }
}


