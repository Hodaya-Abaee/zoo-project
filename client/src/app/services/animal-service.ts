import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Animals } from '../classes/Animals';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class AnimalService {
  constructor(public http: HttpClient) { }

  GetAllAnimals(): Observable<Array<Animals>> {
    return this.http.get<Array<Animals>>(`${environment.apiUrl}/api/Animals/GetAllAnimals`);
  }
}