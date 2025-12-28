import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Isse import karein

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EventComponent } from './event/event.component';
import { LoopComponent } from './loop/loop.component';
import { CardsComponent } from './cards/cards.component';
import { FormComponent } from './form/form.component';
import { PipesComponent } from './pipes/pipes.component';
import { SearchPipe } from './search.pipe';

@NgModule({
  declarations: [
    AppComponent,
    EventComponent,
    LoopComponent,
    CardsComponent,
    FormComponent,
    PipesComponent,
    SearchPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule // Yahan FormsModule ko add karein
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
