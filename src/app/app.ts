import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule,CommonModule,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTask: string = '';
  tasks:{ text: string; completed: boolean ,editing:boolean}[] = [];

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({ text: this.newTask, completed: false, editing:false });
      this.newTask = '';
    }
  }
  //Marks as done
  toggleTask( index: number ) {

    this.tasks[index].completed=!this.tasks[index].completed;
  }
  //Deletes task
  deleteTask( index: number ) {
    this.tasks.splice(index,1);
  }
  //edit task
  editTask(index:number){
    this.tasks[index].editing=true
  }
  //save task
  saveTask(index:number){
    this.tasks[index].editing=false
  }
}
