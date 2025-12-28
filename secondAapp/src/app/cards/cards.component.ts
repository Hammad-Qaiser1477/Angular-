import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent {
  cards=
  [
    {title:"Rose",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/rose.png"},

    {title:"Daisy",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/daisy.png"},

    {title:"Lilly",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/lilly.png"},

    {title:"Jasmine",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/jasmine.png"},

    {title:"Sunflower",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/sunflower.png"},

    {title:"Lotus",desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro nihil totam unde magnam quasi tempora sequi! Qui unde dolorem repellendus molestias quos cum rem fugiat quas! Error deleniti nemo mollitia!",profile:"assets/images/lotus.png"}

  ]
  searchtext="";
}
