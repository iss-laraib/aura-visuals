import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface WorkItem  { id:number; title:string; cat:string; tag:string; desc:string; bg:string; }
export interface Review    { name:string; role:string; text:string; }
export interface ContactForm { name:string; email:string; phone:string; service:string; message:string; }

@Injectable({ providedIn:'root' })
export class PortfolioService {
  private api = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getWork(): WorkItem[] {
    return [
      { id:1, title:'Alma Kitchen',          cat:'branding',   tag:'Brand Identity',  desc:'Logo, palette, guidelines',      bg:'linear-gradient(135deg,#D4885A,#2C1810)' },
      { id:2, title:'Instagram Posts — Food', cat:'social',     tag:'Social Media',    desc:'Feed posts + story templates',   bg:'linear-gradient(135deg,#F9E8E0,#C2847A)' },
      { id:3, title:'Nikah Ceremony Card',    cat:'invitation', tag:'Invitation Card', desc:'Digital + print ready',          bg:'linear-gradient(135deg,#C9A84C,#F5F0E8)' },
      { id:4, title:'Gym Brand Posts',        cat:'social',     tag:'Social Media',    desc:'3-post bold carousel design',    bg:'linear-gradient(135deg,#0A0A0A,#FF4D00)' },
      { id:5, title:'Velour Beauty Brand',    cat:'branding',   tag:'Branding',        desc:'Full feminine visual identity',  bg:'linear-gradient(135deg,#C2847A,#F9E8E0)' },
      { id:6, title:'Birthday Celebration',   cat:'invitation', tag:'Invitation',      desc:'Luxury card design',             bg:'linear-gradient(135deg,#D4A5A5,#2C2C2C)' },
    ];
  }

  getReviews(): Review[] {
    return [
      { name:'Sara Ahmed',   role:'Food Brand Owner',  text:'Aqsa designed our entire brand identity. Results were beyond expectations — clean, warm, so on-point!' },
      { name:'Fatima Khan',  role:'Event Planner',     text:'The Nikah invitation cards were absolutely stunning. All our guests were asking where we got them.' },
      { name:'Ali Raza',     role:'Gym Owner',         text:'Our social media went from boring to fire after working with The Aura Visuals. Highly recommend!' },
    ];
  }

  submitContact(data: ContactForm): Observable<any> {
    return this.http.post(`${this.api}/contact`, data)
      .pipe(catchError(() => of({ success:true, offline:true })));
  }

  getInquiries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/contact`)
      .pipe(catchError(() => of([
        { _id:'1', name:'Aisha Malik', email:'aisha@ex.com', service:'Full Brand Identity', message:'Need a complete brand package for my bakery.', createdAt: new Date() },
        { _id:'2', name:'Usman Tariq', email:'usman@ex.com', service:'Social Media Design', message:'Instagram post templates for my gym.', createdAt: new Date() },
        { _id:'3', name:'Mariam Shah', email:'mariam@ex.com', service:'Invitation Cards',   message:'Nikah ceremony cards for August 2026.', createdAt: new Date() },
      ])));
  }
}
