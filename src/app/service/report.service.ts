import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  baseUrl = `${environment.apiPrefix}/api/reports`;
  constructor(private http: HttpClient) { }

  save(report: Report): Observable<Report>{
    const url = `${this.baseUrl}/save`;
    return this.http.get<Report>(url, {params: {report: JSON.stringify(report)}});
  }

  findOne(coalConfId: number): Observable<Report>{
    const url = `${this.baseUrl}/coal/${coalConfId}`;
    return this.http.get<Report>(url);
  }

  export(param: any){
    const url = `${this.baseUrl}/export`;
    return this.http.get(url, {params: {param: JSON.stringify(param)}, responseType: 'blob'});
  }

  download(coalConfId: number){
    const url = `${this.baseUrl}/download/${coalConfId}`;
    return this.http.get(url, {responseType: 'blob'})
  }
}

export class Report{

  id?: number;
  coalConfId?: number;
  phone?: string;
  coalType?: string;
  checkDate?: string | null;
  up_M4?: number;
  up_A4?: number;
  up_V4?: number;
  up_S?: number;
  up_C?: number;
  report1?: number;
  report2?: number;
  report3?: number;
  eggCone2?: number;
  up_Aar?: number;
  up_Ad?: number;
  up_Var?: number;
  up_Vd?: number;
  up_Vdaf?: number;
  up_H?: string = '';
  up_P?: number;
  up_G?: number;
  slime: string = '';// 煤泥
  cleanCoal: string = ''; // 精煤
  ganGue: string = ''; // 矸石
  note?: string;

  s_ar?: number;
  s_d?: number;
  fc_d?: number;

  aft_dt?: number;
  aft_st?: number;
  aft_ht?: number;
  aft_ft?: number;
  hgi?: number

  qgr_d?: number;
}
