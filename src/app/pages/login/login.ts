import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {
  username = '';
  password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    if (this.auth.login(this.username, this.password)) {
      alert('Đăng nhập thành công!');
      this.router.navigate(['/products']);
    } else {
      this.message = 'Sai tài khoản hoặc mật khẩu!';
    }
  }
}
