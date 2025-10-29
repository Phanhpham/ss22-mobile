// app/(tabs)/(tasks)/add.tsx
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import TaskForm from "../../../components/TaskForm";
import { apiPost } from "../../../lib/api";
import { CreateTaskRequest, TaskFormData, TaskPriority } from "../../../types";

// Định nghĩa schema validation khớp với TaskFormData
const schema: yup.ObjectSchema<TaskFormData> = yup
  .object({
    name: yup
      .string()
      .required("Tên công việc là bắt buộc")
      .min(3, "Tên phải có ít nhất 3 ký tự"),
    priority: yup
      .mixed<TaskPriority>()
      .oneOf(Object.values(TaskPriority))
      .required(),
    description: yup.string().required().default(""),
  })
  .required();

export default function AddTaskScreen() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      priority: TaskPriority.Medium,
      description: "",
    },
  });

  const onSubmit = async (data: TaskFormData) => {
    const payload: CreateTaskRequest = {
      name: data.name,
      priority: data.priority,
      description: data.description || undefined,
    };
    await apiPost("/api/v1/tasks", payload);
    router.back();
  };

  return (
    <TaskForm
      control={control}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}
