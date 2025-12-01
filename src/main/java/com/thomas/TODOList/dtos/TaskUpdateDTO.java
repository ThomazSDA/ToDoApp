package com.thomas.TODOList.dtos;

import com.thomas.TODOList.Task;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TaskUpdateDTO(
        @NotBlank(message = "Title is required.")
        @Size(min=1, max=100)
        String title,

        @Size(min=1, max=1000)
        String description
) {
    public void updateEntity(Task task) {
        task.setTitle(title);
        task.setDescription(description);
    }
}
