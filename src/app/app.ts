import { Component } from '@angular/core';
import { DashboardPage } from './features/dashboard/dashboard-page';

@Component({
  selector: 'app-root',
  imports: [DashboardPage],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {}
