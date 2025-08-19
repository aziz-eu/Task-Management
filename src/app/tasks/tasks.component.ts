import { Component, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";
import { NewTaskComponent } from "./new-task/new-task.component";
import { AddTask } from './task/task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({required: true}) name!: string |undefined
  @Input({required: true}) userId!: string
  isAddingTask = false

  /**
   *
   */
  constructor(private tasksService: TasksService) {

    
  }



  get selectedUserTasks(){
    return this.tasksService.getTaskByUserId(this.userId)
  }

  onCompleted(taskId: string){

    this.tasksService.deleteTask(taskId)

  }
  onAddBtnClick(){
    this.isAddingTask = true
  }

  onCancelTask(){
    this.isAddingTask = false
  }
  onAddTask(task : AddTask){
      this.tasksService.addNewTask(task, this.userId)  
       this.isAddingTask = false

  }

}
