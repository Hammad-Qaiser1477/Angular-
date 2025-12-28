import { Component } from '@angular/core';

@Component({
  selector: 'app-loop',
  templateUrl: './loop.component.html',
  styleUrl: './loop.component.css'
})
export class LoopComponent {

  user=["Hammad","ali","Sara","Marium","Ahmed"];


  users=
  [
    {id:1,name:"Hammad",age:22,profile:"assets/images/male.png"},
    {id:2,name:"Hafsa",age:26,profile:"assets/images/female.png"},
    {id:3,name:"Hameed",age:28,profile:"assets/images/male.png"},
    {id:4,name:"Hania",age:21,profile:"assets/images/female.png"},
    {id:5,name:"Haseeb",age:23,profile:"assets/images/male.png"}
  ]

}
