import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../components/header/header';
import { Navbar } from '../../components/navbar/navbar';
import { Notice } from '../../components/notice/notice';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, Header, Navbar, Notice, Footer],
  templateUrl: './public-layout.html',
})
export class PublicLayout { }