import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  username = '';
  password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    if (this.auth.register(this.username, this.password)) {
      alert('Đăng ký thành công!');
      this.router.navigate(['/login']);   // 👉 Sau khi đăng ký chuyển về login
    } else {
      this.message = 'Tên đăng nhập đã tồn tại!';
    }
  }
}
