import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router, RouterModule } from '@angular/router';
import { BaseRepository } from '../../Services/base.repository';

@Component({
  selector: 'app-add-students',
  imports: [ReactiveFormsModule,RouterModule,CommonModule],
  templateUrl: './add-students.html',
  styleUrl: './add-students.css'
})
export class AddStudents {
StudentsData!: FormGroup;
  StudentsRecord: any;
  StudentsId: number | null = null;
 

  constructor(
   private baserepository:BaseRepository,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    // Initialize form
    this.StudentsData = new FormGroup({
      name: new FormControl('', Validators.required),
      class: new FormControl('', Validators.required),
      rollNo: new FormControl('', Validators.required),
      phoneNo: new FormControl('', Validators.required),
    });

    // Get query params and fetch bike
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      if (params['StudentsId']) {
        this.StudentsId = Number(params['StudentsId']);
        this.getStudentsById(this.StudentsId);
      }
    });
  }

   getStudentsById(id: number) {
        this.baserepository.request(`Students/GetById?Id=${id}`, 'GET').subscribe({
      next: (result: any) => {
        this.StudentsRecord = result.result;
        console.log('Fetched Students:', this.StudentsRecord);

        if (this.StudentsRecord) {
          this.StudentsData.patchValue({
            name: this.StudentsRecord.name,
            class: this.StudentsRecord.class,
            rollNo: this.StudentsRecord.rollNo,
            phoneNo: this.StudentsRecord.phoneNo,
          });
        }
      },
      error: (err: any) => {
        console.error('Error fetching Students:', err);
      }
    });
  }

saveUpdateStudents() {
    if (this.StudentsData.invalid) {
      this.StudentsData.markAllAsTouched();
      return;
    }


    const { name, class:classId,rollNo,phoneNo } = this.StudentsData.value;

    const payload = {
      name: name,
      class: classId,
      rollNo:rollNo,
      phoneNo:phoneNo,
      id: this.StudentsId && this.StudentsId > 0 ? this.StudentsId : 0,
    }




    // Decide between save or update
    const requestType = 'POST';
    const endpoint = `Students`;

    this.baserepository.request(endpoint, requestType, payload).subscribe({
      next: (res: any) => {
        console.log('Students saved/updated successfully:', res);
        this.router.navigate(['/students']); // navigate after save
      },
      error: (err: any) => {
        console.error('Error saving Studentss:', err);
      }
    });
  }
}
