import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { About } from './about/about/about';
// import { Collections } from './collections/collections/collections';
// import { Contacts } from './contacts/contacts/contacts';
// import { Home } from './home/home/home';
 import { Nav } from './nav/nav/nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
