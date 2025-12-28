import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MyServiceService {
  readonly url="http://localhost:3000/user";

  constructor( private http:HttpClient) {}
  insertdata(stddata:any)
  {
    return this.http.post(this.url,stddata);
  }

// *********************show

showdata()
{

  return this.http.get(this.url);
}

deldata(id:any)
{
  return this.http.delete(`${this.url}/${id}`)

}

}
