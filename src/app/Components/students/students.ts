import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { BaseRepository } from '../../Services/base.repository';

@Component({
  selector: 'app-students',
  imports: [CommonModule,RouterModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {
  StudentsData:any[]=[];

  constructor(private baserepository:BaseRepository,private router:Router){}

  ngOnInit():void{
    this.GetStudents();
  }
GetStudents():void{
  this.baserepository.request<any[]>('Students','GET') .subscribe({
    next:(request:any)=>{
      this.StudentsData=request.result;
      console.log('Students Fetched',this.StudentsData)
    },
error: (err) => console.error('Error fetching posts:', err)
  })
}

UpdateStudents(index : number){
  debugger;
    this.router.navigate(['/addstudents'], {queryParams : {StudentsId : index}})
  }

  deletebike(StudentsId : number){
    debugger;
    this.baserepository.request(`Students?Id=${StudentsId}`, 'DELETE').subscribe({
      next:(result:any)=>{
        if(result.status){
          console.log(result);
          this.GetStudents();
           alert('Students Deleted ')
        }else{
          alert('Not delete Students')
        }
      }
    })
  }
}



