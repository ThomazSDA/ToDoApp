import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { taskApi, type TaskCreateDTO } from "../types/models";
import { useState } from "react";


const TaskForm = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: taskApi.create,
        onSuccess: () => {
            setTask({
                title: "",
                description: "",
                status: "UNFINISHED",
            });
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
            navigate("/");
        },
    });

    const [task, setTask] = useState<TaskCreateDTO>({
        title: "",
        description: "",
        status: "UNFINISHED",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        mutation.mutate(task);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTask({ ...task, [name]: value });
    }

    return (
        <form onSubmit={handleSubmit}>
            <section className="task-form">
                <label htmlFor="title">Title</label>
                <input
                    name="title"
                    type="text"
                    placeholder="Title"
                    value={task.title}
                    onChange={handleChange}
                />
                <label htmlFor="description">Description</label>
                <textarea
                    name="description"
                    rows={5}
                    cols={60}
                    style={{ resize: "none" }}
                    placeholder="Description"
                    value={task.description}
                    onChange={handleChange}
                />
                <button type="submit">Submit</button>
            </section>
        </form>
    );
};

export default TaskForm;