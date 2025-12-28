import { Component } from '@angular/core';
import { MyServiceService } from '../my-service.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private service:MyServiceService){}


  userform=new FormGroup({
    fullname:new FormControl(''),
    email:new FormControl(''),
    mobile:new FormControl(''),
    age:new FormControl(''),
  });

  onsubmit()
  {
    this.service.insertdata(this.userform.value).subscribe((stddata) => {
      alert('Data Inserted');
    })
  }


userdata:any=[];
  ngOnInit(): void
 {
  this.service.showdata().subscribe((alldata)=>{
    this.userdata=alldata;
  })
 }
//  *************delete

deleteuser(delid:any)
{
  // console.log(delid)
  this.service.deldata(delid).subscribe((del)=>{
this.ngOnInit();
  });
}


}
