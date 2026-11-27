import { Component } from '@angular/core';
import { IStudent } from '../../model/student'
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student-service'
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  selector: 'app-add-student',
  styleUrl: './add-student.css',
  templateUrl: './add-student.html',
})
export class AddStudent {
  constructor(private studentService : StudentService, private router : Router ){}

  student : IStudent = {
    name: "",
    age: 0,
    contact: "",
    course: ""
  }

  addStudent() {
    this.studentService.addStudent(this.student)
    
    this.student = {
      name: "",
      age: 0,
      contact: "",
      course: ""
    }

    this.router.navigateByUrl('students')

  }
}
