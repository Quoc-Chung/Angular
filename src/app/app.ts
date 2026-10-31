import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './components/parent-component/parent-component';
import { FormDemo } from './form-demo/form-demo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ParentComponent, FormDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basic_angular');
}
