import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FeedingTimes } from '../classes/FeedingTimes';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class FeedingTimesService {
  constructor(public http: HttpClient) { }

  GetFeedingTimeByCodeAnimals(codeAnimals: number): Observable<Array<FeedingTimes>> {
    return this.http.get<Array<FeedingTimes>>(`${environment.apiUrl}/api/FeedingTimes/GetFeedingTimeByCodeAnimals?codeAnimals=${codeAnimals}`);
  }

}
