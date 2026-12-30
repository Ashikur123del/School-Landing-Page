import { Component, OnInit, inject } from '@angular/core';
import { FooterService } from '../../services/footer/footer.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  private footerService = inject(FooterService);

  readonly data = this.footerService.data;

  ngOnInit(): void {
    this.footerService.load();
  }
}
