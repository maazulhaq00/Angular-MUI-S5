import { Component } from '@angular/core';
import { StudentService } from '../../services/student-service'
import { IStudent } from '../../model/student'
import {MatTableModule} from '@angular/material/table';


@Component({
  imports: [MatTableModule],
  selector: 'app-students-table',
  styleUrl: './students-table.css',
  templateUrl: './students-table.html',
})
export class StudentsTable {
  
  displayedColumns : string[] = ['name', 'age', 'course', 'contact']
  
  students : IStudent[] = []

  constructor(private studentService : StudentService){}


  ngOnInit(){
    this.students = this.studentService.getStudents();
    console.log(this.students)
  }


}
