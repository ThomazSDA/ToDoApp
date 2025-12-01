import { format } from "date-fns";
import { setTask } from "../store/taskStore";
import type { TaskSummaryDTO } from "../types/models";
import { useTaskToggle } from "./useTaskToggle";

interface TaskItemProps {
    task: TaskSummaryDTO
}

const TaskItem = ({ task }: TaskItemProps) => {
    const toggleMutation = useTaskToggle();

    return (
        <tr
            onClick={() => setTask(task)}
            style={{ cursor: "pointer" }}>
            <th scope="row">{task.title}</th>
            <td>
                <button
                    onClick={(e) => {
                    e.stopPropagation();
                    toggleMutation.mutate(task.id);
                    }}>{task.status}
                </button>
            </td>
            <td>
                { format(new Date(task.createdAt), "ddMMMyy" ).toUpperCase()}
            </td>
        </tr>
    );
};

export default TaskItem;