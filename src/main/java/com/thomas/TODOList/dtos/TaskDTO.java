package com.thomas.TODOList.dtos;

import com.thomas.TODOList.Status;
import com.thomas.TODOList.Task;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record TaskDTO(
        Long id,
        String title,
        String description,
        Status status,
        LocalDate createdAt,
        LocalDateTime lastEditedAt
) {
    public static TaskDTO fromEntity(Task task) {
        return new TaskDTO(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getCreatedAt(),
                task.getLastEditedAt()
        );
    }
}
