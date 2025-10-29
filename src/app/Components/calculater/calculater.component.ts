import { Component } from '@angular/core';
import { BaseRepository } from '../../Services/base.repository';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-calculater',
  imports: [ FormsModule,CommonModule],
  templateUrl: './calculater.component.html',
  styleUrl: './calculater.component.css'
})
export class CalculaterComponent {
 num1!: number;
  num2!: number;
  op: string = '+';
  result: any;
  errorMessage: string = '';

  constructor(private _baseRepository: BaseRepository) {}

  
  calculate() {
    
    var bavkendUrl = "Calculater/calculate?num1=" + this.num1 +"&num2="+ this.num2+"&op=%2B"
    this._baseRepository.request(bavkendUrl, 'GET').subscribe({
      next:(result:any)=>{
        if(result.status){
          alert(result.result);
        }else{
        }
      }
    })
  }
}



