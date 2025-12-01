package com.thomas.TODOList;

import com.thomas.TODOList.dtos.*;
import com.thomas.TODOList.exceptions.TaskNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class TaskService {
    private final TaskRepository taskRepository;

    @Autowired
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public TaskDTO createTask(TaskCreateDTO createDTO) {
        return createTask(createDTO, null);
    }

    public TaskDTO createTask(TaskCreateDTO createDTO, LocalDate overrideCreatedAt) {
        Task task = createDTO.toEntity();
        task.setCreatedAt(
                overrideCreatedAt != null
                ? overrideCreatedAt
                : LocalDate.now()
        );

        Task savedTask = taskRepository.save(task);
        return TaskDTO.fromEntity(savedTask);
    }

    public List<TaskDTO> findAll() {
        return taskRepository.findAll().stream().map(TaskDTO::fromEntity).toList();
    }

    public TaskDTO findById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID:" + id));
        return TaskDTO.fromEntity(task);
    }

    public TaskDTO updateTask(Long id, TaskUpdateDTO updateDTO) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID:" + id));

        updateDTO.updateEntity(task);
        task.setLastEditedAt(LocalDateTime.now());
        Task savedTask = taskRepository.save(task);
        return TaskDTO.fromEntity(savedTask);
    }

    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID:" + id));

        taskRepository.delete(task);
    }

    public TaskDTO toggleStatus(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID:" + id));

        task.setStatus(task.getStatus() == Status.FINISHED ? Status.UNFINISHED : Status.FINISHED);
        task.setLastEditedAt(LocalDateTime.now());
        Task savedTask = taskRepository.save(task);
        return TaskDTO.fromEntity(savedTask);
    }
}
