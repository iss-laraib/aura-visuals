import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { PortfolioService, WorkItem, Review } from '../../services/portfolio.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // Work / portfolio\
  //ts file
  allWork: WorkItem[] = [];
  filtered: WorkItem[] = [];
  activeFilter = 'all';
  filters = ['all','branding','social','invitation'];

  // Reviews
  reviews: Review[] = [];

  // Contact form
  contactForm!: FormGroup;
  formStatus: 'idle'|'sending'|'ok'|'err' = 'idle';

  // Moodboard
  activeMood = 0;
  moods = [
    { label:'Food & Cooking', emoji:'🍳', colors:['#2C1810','#D4885A','#F2E8D5','#8B4513'], font:'Cormorant + DM Sans', tags:['Warm','Artisan','Rich','Cozy'] },
    { label:'Fitness & Gym',  emoji:'💪', colors:['#0A0A0A','#FF4D00','#1A1A2E','#E8E8E8'], font:'Bebas Neue + DM Sans', tags:['Bold','Raw','Power','Drive'] },
    { label:'Luxury Events',  emoji:'💌', colors:['#F5F0E8','#C9A84C','#2C2C2C','#D4A5A5'], font:'Cormorant + Lato',    tags:['Elegant','Gold','Intimate','Luxe'] },
    { label:'Beauty',         emoji:'✨', colors:['#F9E8E0','#C2847A','#3D2B2B','#F0D9CE'], font:'Playfair + DM Sans',  tags:['Soft','Glow','Feminine','Pure'] },
  ];

  // Parallax orb
  orbX = 0; orbY = 0;

  constructor(private ps: PortfolioService, private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit() {
    this.allWork = this.ps.getWork();
    this.filtered = this.allWork;
    this.reviews  = this.ps.getReviews();
    this.contactForm = this.fb.group({
      name:    ['', [Validators.required, Validators.minLength(2)]],
      email:   ['', [Validators.required, Validators.email]],
      phone:   ['', [Validators.pattern(/^[0-9+\-\s]{7,15}$/)]],
      service: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  @HostListener('window:mousemove', ['$event'])
  onMouse(e: MouseEvent) {
    this.orbX = (e.clientX / window.innerWidth  - .5) * 30;
    this.orbY = (e.clientY / window.innerHeight - .5) * 30;
  }

  setFilter(f: string) {
    this.activeFilter = f;
    this.filtered = f === 'all' ? this.allWork : this.allWork.filter(i => i.cat === f);
  }

  get f() { return this.contactForm.controls; }

  onSubmit() {
    if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
    this.formStatus = 'sending';
    this.ps.submitContact(this.contactForm.value).subscribe({
      next: () => { this.formStatus = 'ok'; this.contactForm.reset(); setTimeout(() => this.formStatus = 'idle', 6000); },
      error: () => { this.formStatus = 'err'; setTimeout(() => this.formStatus = 'idle', 6000); }
    });
  }

  go(id: string) { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }); }
  year = new Date().getFullYear();
}
