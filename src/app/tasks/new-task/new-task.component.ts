import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddTask } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Output() cancel = new EventEmitter<void>();
  @Input({required:true}) userId!: string
  
  private taskService = inject(TasksService)
  enteredTitle = "";
  enteredSummary = "";
  enterDate = "";

  onCancel(){
    this.cancel.emit();
  }

  onSubmit(){
    this.taskService.addNewTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enterDate
    }, this.userId)
  this.cancel.emit();
  }

}
