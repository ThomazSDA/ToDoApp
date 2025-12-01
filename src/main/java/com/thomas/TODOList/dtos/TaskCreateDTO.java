package com.thomas.TODOList.dtos;

import com.thomas.TODOList.Status;
import com.thomas.TODOList.Task;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TaskCreateDTO(
        @NotBlank(message = "Title is required.")
        @Size(min=1, max=100)
        String title,

        @Size(min=1, max=1000)
        String description,

        Status status
) {
    public Task toEntity() {
        Task task = new Task();
        task.setTitle(title);
        task.setDescription(description);
        task.setStatus(Status.UNFINISHED);
        return task;
    }
}
