import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, SlicePipe, TitleCasePipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, SlicePipe, TitleCasePipe],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  inquiries: any[] = [];
  loading = true;
  today = new Date();

  get stats() {
    return {
      total:   this.inquiries.length,
      brand:   this.inquiries.filter(i => i.service?.toLowerCase().includes('brand')).length,
      social:  this.inquiries.filter(i => i.service?.toLowerCase().includes('social')).length,
      invite:  this.inquiries.filter(i => i.service?.toLowerCase().includes('invit')).length,
    };
  }

  constructor(public auth: AuthService, private ps: PortfolioService, private router: Router) {}

  ngOnInit() {
    this.ps.getInquiries().subscribe(data => { this.inquiries = data; this.loading = false; });
  }

  logout() { this.auth.logout(); this.router.navigate(['/']); }
}
