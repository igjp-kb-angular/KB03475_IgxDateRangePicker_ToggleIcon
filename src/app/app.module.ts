import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from "@angular/forms";

import {
  IgxDateRangePickerModule,
  IgxInputGroupModule,
  IgxIconModule } from 'igniteui-angular';
import { HammerModule } from "@angular/platform-browser";

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    IgxDateRangePickerModule,
    IgxInputGroupModule,
    IgxIconModule,
    HammerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
