/* tslint:disable */
/* eslint-disable */
// Generated using typescript-generator version 3.2.1263 on 2025-11-28 22:48:07.

import { api } from "./api";

export interface TaskCreateDTO {
    title: string;
    description: string;
    status: Status;
}

export interface TaskDTO {
    id: number;
    title: string;
    description: string;
    status: Status;
    createdAt: Date;
    lastEditedAt?: Date;
}

export interface TaskSummaryDTO {
    id: number
    title: string;
    status: Status;
    createdAt: Date;
}

export interface TaskUpdateDTO {
    title: string;
    description: string;
}

export type Status = "UNFINISHED" | "FINISHED";

export const taskApi = {
    create: (task: TaskCreateDTO) =>
        api.post<TaskDTO>("/todos", task),
    getOne: (taskId: number) => api.get<TaskDTO>(`/todos/${taskId}`),
    getAll: () => api.get<TaskSummaryDTO[]>("/todos"),
    delete: (taskId: number) => api.delete(`/todos/${taskId}`),
    patch: (taskId: number) => api.patch<TaskDTO>(`/todos/${taskId}/toggle`),
};