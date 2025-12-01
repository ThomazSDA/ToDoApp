import { useQuery } from "@tanstack/react-query";
import { clearTask, useTask } from "../store/taskStore";
import { taskApi } from "../types/models";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import { format } from "date-fns";

const TaskDetail = () => {
    const taskSummary = useTask();
    const navigate = useNavigate();

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") navigate(-1);
        };
    
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [navigate]);
    
    if (!taskSummary) return <p>No task selected.</p>;

    const { data: task, isLoading } = useQuery({
        queryKey: ["task", taskSummary.id],
        queryFn: () => taskApi.getOne(taskSummary.id),
    });

    if (isLoading) return <p>Loading task...</p>
    if (!task) return <p>Task not found.</p>

    return (
        <>
        <button
            onClick={clearTask}
            style={{ cursor: "pointer" }}
            >← Back</button>
        <article>
            <h1>{task.title}</h1>
            <p>{task.description}</p>
            <p>{task.status}</p>
            <p>Created on { format(new Date(task.createdAt), "PPP" )}</p>
            {task.lastEditedAt && ( <p>Edited on { format(new Date(task.lastEditedAt), "dd-MM-yyyy, HH:mm" )}</p> )}
        </article>
        </>
    )
}

export default TaskDetail;