import { Task } from "../tasks";
import { createTask } from "../db/queries";
import { updateTask } from "../db/queries";
import { deleteTask } from "../db/queries";

export const createTaskAction = async (task: Task) => { 
    const result = await createTask(task);
    return result;
}

export const updateTaskAction = async (id: number, data: { title: string; description?: string; columnId: number; }) => {
    const result = await updateTask(id, data);
    return result;
}

export const deleteTaskAction = async (taskId: number) => {
    const result = await deleteTask(taskId);
    return result;
}

