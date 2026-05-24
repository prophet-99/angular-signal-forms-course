import { Component } from '@angular/core';

import { BasicForm } from '@/components/basic-form/basic-form';
import { BasicSignalsForm } from '@/components/basic-signals-form/basic-signals-form';

@Component({
  selector: 'app-root',
  imports: [BasicForm, BasicSignalsForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
