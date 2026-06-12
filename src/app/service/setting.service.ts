import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SettingService {

  setting!: Setting;

  constructor() {
  }
}

export class Setting {
  webTitle?: string;
  reportTile?: string;
  reportTag?: string;
  address?: string;
  phone?: string;
  person?: string;
}
