import { Component, OnInit, inject } from '@angular/core';

import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

type LoadState = 'loading' | 'error' | 'loaded';

@Component({
  selector: 'app-users-page',
  standalone: false,
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.scss'],
})
export class UsersPageComponent implements OnInit {
  private readonly userService = inject(UserService);

  state: LoadState = 'loading';
  users: User[] = [];
  selectedUser: User | null = null;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.state = 'loading';

    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.state = 'loaded';
      },
      error: () => {
        this.state = 'error';
      },
    });
  }

  selectUser(user: User): void {
    this.selectedUser = user;
  }

  clearSelection(): void {
    this.selectedUser = null;
  }
}
