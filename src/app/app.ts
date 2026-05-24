import { Component } from '@angular/core';

import { BasicForm } from '@/components/basic-form/basic-form';

@Component({
  selector: 'app-root',
  imports: [BasicForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
