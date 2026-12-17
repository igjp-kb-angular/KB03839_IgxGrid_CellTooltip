import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxTooltipDirective, IgxTooltipTargetDirective } from '@infragistics/igniteui-angular/directives';
import { IgxCellTemplateDirective, IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent, IgxCellTemplateDirective, IgxTooltipDirective, IgxTooltipTargetDirective],
})
export class Home {
  protected readonly data = signal([
    { ProductId: 0, ProductName: 'えんぴつ', StockedAmount: 50 },
    { ProductId: 1, ProductName: '3色ボールペン', StockedAmount: 31 },
    { ProductId: 2, ProductName: 'のり', StockedAmount: 37 },
    { ProductId: 3, ProductName: '定規', StockedAmount: 6 },
  ]);
}
