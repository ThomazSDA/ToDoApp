package com.thomas.TODOList.dtos;

import com.thomas.TODOList.Status;
import com.thomas.TODOList.Task;

import java.time.LocalDate;

public record TaskSummaryDTO(
        Long id,
        String title,
        Status status,
        LocalDate createdAt
) {
    public static TaskSummaryDTO fromEntity(Task task) {
        return new TaskSummaryDTO(
                task.getId(),
                task.getTitle(),
                task.getStatus(),
                task.getCreatedAt()
        );
    }
}
