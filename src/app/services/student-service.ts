import { Service } from '@angular/core';
import { IStudent } from '../model/student'

@Service()
export class StudentService {
    studentsList: IStudent[] = []

    addStudent(student: IStudent){
        this.studentsList.push(student)
        // console.log(this.studentsList);
        
    }

    getStudents() : IStudent[] {
        return this.studentsList
    }
}

// ng g s studentService