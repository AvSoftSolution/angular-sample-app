import { Routes } from '@angular/router';
import { CalculaterComponent } from './Components/calculater/calculater.component';
import { Students } from './Components/students/students';
import { AddStudents } from './Components/add-students/add-students';

export const routes: Routes = [
    {path:'calculater',component:CalculaterComponent},
    {path:'students',component:Students},
    {path:'addstudents',component:AddStudents},
];
