import {APP_INITIALIZER, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {SharedModule} from "./shared/shared.module";
import {DefaultInterceptor} from "./interceptor/default.interceptor";
import {HTTP_INTERCEPTORS} from "@angular/common/http";
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { zh_CN } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import {StartUpService} from "./service/start-up.service";
import {NzNotificationService} from "ng-zorro-antd/notification";

registerLocaleData(zh);

export function StartupServiceFactory(startupService: StartUpService) {
  return () => startupService.load();
}

const APPINIT_PROVIDES = [
  StartUpService,
  {
    provide: APP_INITIALIZER,
    useFactory: StartupServiceFactory,
    deps: [StartUpService],
    multi: true,
  },
  NzNotificationService,
];

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    SharedModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: DefaultInterceptor, multi: true },
    { provide: NZ_I18N, useValue: zh_CN },
    ...APPINIT_PROVIDES
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
