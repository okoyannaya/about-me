import { Component } from '@angular/core';

import { Reveal } from '@directives/reveal';

import { Header } from './header/header';

@Component({
  selector: 'app-layout',
  imports: [Header, Reveal],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {}
