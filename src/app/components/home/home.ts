import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {MatListModule} from '@angular/material/list';

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, 
    FormsModule, MatListModule, CommonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  task : string = ""

  tasksList: string[] = []

  addTask(){
    this.tasksList.push(this.task)
    this.task = ""

    console.log(this.tasksList)
  }
}
