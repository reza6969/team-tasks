"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Task } from "@/lib/tasks"
import { taskFormSchema, TaskFormValues } from "@/lib/zod-schemas"
import { updateTaskAction } from "@/app/update-task-action"

interface TaskDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  initialData?: Task
  onSubmit?: (data: TaskFormValues) => void
  columnId?: number
}

export function TaskDialog({ open, onOpenChange, initialData, onSubmit, columnId }: TaskDialogProps) {
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      status: initialData?.status ?? "todo",
      description: initialData?.description ?? "",
      columnId: columnId ?? initialData?.columnId ?? 0,
    },
  })

  // Reset form when initialData changes (for editing)
  useEffect(() => {
    if (open) {
      form.reset({
        title: initialData?.title ?? "",
        status: initialData?.status ?? "todo",
        description: initialData?.description ?? "",
        columnId: columnId ?? initialData?.columnId ?? 0,
      })
    }
  }, [open, initialData, columnId, form])

  async function handleSubmit(data: TaskFormValues) {
    console.log("handleSubmit", data);
    if (initialData?.id) {
      const idNum = Number.parseInt(initialData.id as unknown as string, 10)
      const result = await updateTaskAction(idNum, data)
      if (result?.error) {
        console.error(result.error, result.details)
        return
      }
      // allow caller to update local state if provided
      onSubmit?.(data)
    } else {
      onSubmit?.(data)
    }
    onOpenChange?.(false)
    form.reset()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Task" : "Create Task"}</DialogTitle>
          <DialogDescription>
            {initialData ? "Make changes to your task here." : "Add a new task to your board."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter task title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter task description"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="todo">Todo</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{initialData ? "Save Changes" : "Create Task"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
} 