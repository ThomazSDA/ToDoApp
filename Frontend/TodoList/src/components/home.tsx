import { useQuery } from "@tanstack/react-query";
import { useTask } from "../store/taskStore"
import { taskApi, type TaskSummaryDTO } from "../types/models";
import TaskDetail from "./taskDetail";
import TaskList from "./taskList";

const HomePage = () => {
    const task = useTask();

    const {
        data: tasks,
        isLoading,
        error,
    } = useQuery<TaskSummaryDTO[]>({
        queryKey: ["tasks"],
        queryFn: taskApi.getAll,
    });

    if (isLoading) { return <div>Loading tasks...</div>; }

    if (error) { return <div style={{ color: "red" }}>Error: {error.message}</div>; }

    if (task) {
        return <TaskDetail />
    }

    return <TaskList tasks={tasks!} />
};

export default HomePage;