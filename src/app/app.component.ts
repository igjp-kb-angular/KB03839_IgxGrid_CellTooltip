import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb3839-app1';

  public data: any[];

  constructor(){}

  ngOnInit(): void {
    this.data = [
      { "ProductId": 0, "ProductName": "えんぴつ", "StockedAmount": 50 },
      { "ProductId": 1, "ProductName": "3色ボールペン", "StockedAmount": 31 },
      { "ProductId": 2, "ProductName": "のり", "StockedAmount": 37 },
      { "ProductId": 3, "ProductName": "定規", "StockedAmount": 6 },
    ];
  }
}

