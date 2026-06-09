import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  open = false;
  user: any = null;

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit() { this.auth.user$.subscribe(u => this.user = u); }

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 60; }

  go(id: string) {
    this.open = false;
    if (this.router.url !== '/') { this.router.navigate(['/']).then(() => setTimeout(() => this.scrollTo(id), 150)); }
    else this.scrollTo(id);
  }

  private scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }); }

  logout() { this.auth.logout(); this.router.navigate(['/']); this.open = false; }
}
