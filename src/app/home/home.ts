import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DateRange } from '@infragistics/igniteui-angular/core';
import { IGX_DATE_RANGE_PICKER_DIRECTIVES } from '@infragistics/igniteui-angular/date-picker';
import { IgxDateTimeEditorDirective } from '@infragistics/igniteui-angular/directives';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import { IgxInputDirective } from '@infragistics/igniteui-angular/input-group';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IGX_DATE_RANGE_PICKER_DIRECTIVES, IgxDateTimeEditorDirective, IgxIconComponent, IgxInputDirective],
})
export class Home {
  protected range1: DateRange = { start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 2)) };
  protected range2: DateRange = { start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 1)) };
}
