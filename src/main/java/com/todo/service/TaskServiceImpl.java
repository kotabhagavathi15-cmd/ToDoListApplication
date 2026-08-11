package com.todo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.todo.entity.Task;
import com.todo.repository.TaskRepository;
 
@Service
public class TaskServiceImpl implements TaskService {
	private final TaskRepository taskRepository;

    public TaskServiceImpl(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

	@Override
	public Task addTask(Task task) {
		return taskRepository.save(task);
	}
	

	@Override
	public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

	@Override
	public Task getTaskById(Long id) {
		return taskRepository.findById(id).orElse(null);
		
	}

	@Override
	public Task updateTask(Long id, Task task) {
		 Task existingTask = taskRepository.findById(id).orElse(null);

	        if (existingTask != null) {

	            existingTask.setTitle(task.getTitle());
	            existingTask.setDescription(task.getDescription());
	            existingTask.setStatus(task.getStatus());

	            return taskRepository.save(existingTask);
	        }

	        return null;
	    
			}

	@Override
	public void deleteTask(Long id) {
		   taskRepository.deleteById(id);
    }
		
		
	}


