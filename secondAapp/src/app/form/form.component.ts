import { Component } from '@angular/core';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
userdata:any={}

getdata(data:any)
{
  this.userdata=data
}
clearData() {
  this.userdata= null; // Data ko clear karein
}
}
