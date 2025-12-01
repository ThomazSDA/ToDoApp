import type { TaskSummaryDTO } from "../types/models";
import TaskItem from "./taskItem";

interface TaskListProps {
    tasks: TaskSummaryDTO[];
}

const TaskList = ({ tasks }: TaskListProps) => {
    if (tasks.length === 0) return <p>No tasks found.</p>

    return (
        <table>
            <thead>
                <tr>
                    <th scope="col">Title</th>
                    <th scope="col">Status</th>
                    <th scope="col">Created at</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map((task) => (
                    <TaskItem key={task.title} task={task} />
                ))}
            </tbody>
        </table>
    );
};

export default TaskList;