import { Component } from '@angular/core';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrl: './event.component.css'
})
export class EventComponent {
  msg()
  {
    alert("Hello World")
  }
  keyup_event(a:string)
  {
    alert("Hello Hammad")
  }
  keydown_event(b:string)
  {
    alert("Hello Hafiz")
  }
  over()
  {
    alert("Mouse is Over")
  }
  name="";
  getdata(e:string)
  {
    this.name=e
  }
 submittedvalue= "";
 getname(z:string)
 {
  this.submittedvalue=z;

 }



}
