package com.thomas.TODOList.init;

import com.thomas.TODOList.Status;
import com.thomas.TODOList.TaskService;
import com.thomas.TODOList.dtos.TaskCreateDTO;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer {
    private final TaskService taskService;

    @Autowired
    public DataInitializer(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostConstruct
    public void createData() {
        taskService.createTask(new TaskCreateDTO("Creating ToDo list App","What it says on the tin", Status.UNFINISHED),LocalDate.now().minusDays(5));
        taskService.createTask(new TaskCreateDTO("Becoming the very best...","I wanna be the very best, like no one ever was. To catch them is my real test to train them is my cause.", Status.UNFINISHED),LocalDate.now().minusWeeks(1));
        taskService.createTask(new TaskCreateDTO("Building a Lego Dragon","Building a giant Lego Dragon.", Status.UNFINISHED),LocalDate.of(2024,6,17));
    }
}
