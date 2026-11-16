import { Routes } from '@angular/router';
import { Home } from './components/home/home'
import { About } from './components/about/about'
import { AddStudent } from './components/add-student/add-student'
import { StudentsTable } from './components/students-table/students-table'

export const routes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: "about",
        component: About
    },
    {
        path: "add-student",
        component: AddStudent
    },
    {
        path: "students",
        component: StudentsTable
    }
];
