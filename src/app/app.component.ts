import {Component, OnInit} from '@angular/core';
import {Setting, SettingService} from "./service/setting.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  logoSrc = 'https://res.hc-cdn.com/x-roma-components/1.0.10/assets/devui/logo.svg';
  title = 'coal-detector-ui';

  setting!: Setting;

  constructor(private settingService: SettingService) {
  }

  ngOnInit(): void {
    this.setting = this.settingService.setting;
  }
}
