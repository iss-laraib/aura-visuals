import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  mode: 'login'|'reg' = 'login';
  lForm!: FormGroup;
  rForm!: FormGroup;
  err = '';
  retUrl = '/';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private route: ActivatedRoute) {
    if (auth.isLoggedIn) router.navigate([auth.isAdmin ? '/admin' : '/']);
    this.retUrl = this.route.snapshot.queryParams['ret'] || '/';

    this.lForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    this.rForm = this.fb.group({
      name:     ['', [Validators.required, Validators.minLength(2)]],
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm:  ['', Validators.required]
    }, { validators: this.pwMatch });
  }

  pwMatch(g: AbstractControl) {
    return g.get('password')?.value === g.get('confirm')?.value ? null : { mismatch: true };
  }

  get lf() { return this.lForm.controls; }
  get rf() { return this.rForm.controls; }

  login() {
    if (this.lForm.invalid) { this.lForm.markAllAsTouched(); return; }
    const r = this.auth.login(this.lForm.value.email, this.lForm.value.password);
    if (r.ok) this.router.navigate([this.auth.isAdmin ? '/admin' : this.retUrl]);
    else this.err = r.msg;
  }

  register() {
    if (this.rForm.invalid) { this.rForm.markAllAsTouched(); return; }
    const { name, email, password } = this.rForm.value;
    const r = this.auth.register(name, email, password);
    if (r.ok) this.router.navigate(['/']);
    else this.err = r.msg;
  }

  swap(m: 'login'|'reg') { this.mode = m; this.err = ''; }
}
