import { Component, OnInit } from '@angular/core';
import { ConnectionService } from '../connection.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  student = {
    id: null as number | null,
    first_name: '',
    last_name: '',
    email: '',
    phone: ''
  };

  constructor(private connection: ConnectionService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadStudent(Number(id));
    }
  }

  async loadStudent(id: number) {
    try {
      const res = await this.connection.get_student_by_id(id);
      this.student = res;
    } catch (err) {
      console.error('Error loading student:', err);
    }
  }

  async onSubmit(form: any) {
    if (form.valid) {
      try {
        if (this.student.id) {
          await this.connection.update_student(this.student.id, this.student);
          alert('Student updated successfully!');
        } else {
          await this.connection.push_data(this.student);
          alert('Student added successfully!');
        }
        this.router.navigate(['/home']);
      } catch (err) {
        console.error('Error submitting form:', err);
      }
    }
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
