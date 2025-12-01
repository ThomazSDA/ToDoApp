import { useNavigate } from "react-router";
import TaskForm from "./taskForm";
import { useEffect } from "react";


const NewTaskPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") navigate(-1);
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [navigate]);

    return (
        <article>
            <header>
                <button onClick={() => { navigate(-1) }}>← Back</button>
                <h1>Create New Task</h1>
            </header>
            <TaskForm />
        </article>
    );
};

export default NewTaskPage;