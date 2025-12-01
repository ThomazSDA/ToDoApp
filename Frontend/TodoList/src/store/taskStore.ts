import { createStore } from "@odemian/react-store";
import type { TaskSummaryDTO } from "../types/models";

const [useTask, updateTask] = createStore<TaskSummaryDTO | null>(null);
const clearTask = () => updateTask(null);
const setTask = (task: TaskSummaryDTO) => updateTask(task);

export { useTask, updateTask, clearTask, setTask };