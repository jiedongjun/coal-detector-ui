import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {SettingService} from "./setting.service";

@Injectable({
  providedIn: 'root'
})
export class StartUpService {

  constructor(private httpClient: HttpClient, private settingService: SettingService) { }

  private viaHttp(resolve: any, reject: any) {
    this.httpClient.get('assets/setting.json').subscribe(setting => {
      this.settingService.setting = setting;
      resolve(null);
    })
  }

  load(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.viaHttp(resolve, reject);
    });
  }
}
