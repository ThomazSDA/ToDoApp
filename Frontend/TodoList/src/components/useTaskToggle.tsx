import { useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "../types/models";
import { updateTask } from "../store/taskStore";


export const useTaskToggle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (taskId: number) => taskApi.patch(taskId),
        onSuccess: (updatedTask) => {
            updateTask((current) => 
                current?.id === updatedTask.id ? updatedTask : current
        );
        queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};