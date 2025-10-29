import { yupResolver } from "@hookform/resolvers/yup";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";
import * as yup from "yup";
import TaskForm from "../../../components/TaskForm";
import { apiPut } from "../../../lib/api";
import { TaskFormData, TaskPriority, UpdateTaskRequest } from "../../../types";

// Schema khớp tuyệt đối với TaskFormData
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
    description: yup.string().required(),
  })
  .required();

export default function EditTaskScreen() {
  const router = useRouter();
  // Lấy dữ liệu được truyền từ TaskListItem
  const params = useLocalSearchParams() as unknown as TaskFormData & {
    id: string;
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: params.name || "",
      priority: params.priority || TaskPriority.Medium,
      description: params.description || "",
    },
  });

  const onSubmit = handleSubmit(async (data: TaskFormData) => {
    const payload: UpdateTaskRequest = {
      name: data.name,
      priority: data.priority,
      description: data.description || undefined,
    };
    await apiPut(`/api/v1/tasks/${params.id}`, payload);
    router.back();
  });

  if (!params.id) {
    return (
      <View>
        <Text>Không tìm thấy công việc.</Text>
      </View>
    );
  }

  return (
    <TaskForm control={control} errors={errors} onSubmit={onSubmit} isEdit />
  );
}
