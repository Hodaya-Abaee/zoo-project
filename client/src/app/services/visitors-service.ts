import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Visitors } from '../classes/Visitors';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class VisitorsService {
  constructor(public http: HttpClient) { }
  v:Visitors=new Visitors()
  flag:boolean=true
  baseUrl: string = `${environment.apiUrl}/api/Visitors/`;
  
  GetVisitorsById(idVisitors: String):Observable<Visitors>{
    return this.http.get<Visitors>(`${this.baseUrl}GetVisitorsById/${idVisitors}`);
  }

  GetVisitorsByIdAndMail(idVisitors: String, emailVisitors:String):Observable<Visitors>{
    return this.http.get<Visitors>(`${this.baseUrl}GetVisitorsByIdAndMail/${idVisitors}/${emailVisitors}`);
  }

  AddVisitors(visitors: Visitors):Observable<boolean>{
    return this.http.post<boolean>(`${this.baseUrl}AddVisitors`, visitors);
  }
}