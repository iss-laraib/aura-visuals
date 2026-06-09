import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User { id: number; name: string; email: string; role: 'admin'|'user'; }

const USERS = [
  { id:1, name:'Aqsa Bibi', email:'admin@auravisuals.com', password:'admin123', role:'admin' as const },
  { id:2, name:'Demo User',  email:'user@auravisuals.com',  password:'user123',  role:'user'  as const },
];

@Injectable({ providedIn:'root' })
export class AuthService {
  private _user = new BehaviorSubject<User|null>(this._load());
  user$ = this._user.asObservable();

  private _load(): User|null {
    try { const s = localStorage.getItem('av_user'); return s ? JSON.parse(s) : null; }
    catch { return null; }
  }

  get user()    { return this._user.value; }
  get isLoggedIn() { return !!this._user.value; }
  get isAdmin()    { return this._user.value?.role === 'admin'; }

  login(email: string, password: string) {
    const found = USERS.find(u => u.email===email && u.password===password);
    if (!found) return { ok:false, msg:'Invalid email or password' };
    const { password:_, ...safe } = found;
    localStorage.setItem('av_user', JSON.stringify(safe));
    this._user.next(safe);
    return { ok:true, msg:'', user:safe };
  }

  register(name: string, email: string, password: string) {
    if (USERS.find(u=>u.email===email)) return { ok:false, msg:'Email already registered' };
    const safe = { id: Date.now(), name, email, role:'user' as const };
    USERS.push({ ...safe, password });
    localStorage.setItem('av_user', JSON.stringify(safe));
    this._user.next(safe);
    return { ok:true, msg:'' };
  }

  logout() { localStorage.removeItem('av_user'); this._user.next(null); }
}
