import { Component } from '@angular/core';
import { DateRange } from "igniteui-angular";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public range1: DateRange = { start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 2)) };
  public range2: DateRange = { start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 1)) };
}
