import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MenuData, StoreInfo } from '../models/menu.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  http = inject(HttpClient);

  private jsonUrl = 'data/menu.json';
  getMenu(): Observable<MenuData> {
    return this.http.get<MenuData>(this.jsonUrl);
  }
  getStoreInfo() {
    return this.http.get<StoreInfo>('data/store-info.json');
  }
}
