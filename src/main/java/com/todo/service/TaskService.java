package com.todo.service;

import java.util.List;


import com.todo.entity.Task;

public interface TaskService {
	  Task addTask(Task task);

	    List<Task> getAllTasks();

	    Task getTaskById(Long id);

	    Task updateTask(Long id, Task task);

	    void deleteTask(Long id);
	}
	


