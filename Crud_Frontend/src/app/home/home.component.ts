import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ConnectionService } from '../connection.service';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  displayedColumns: string[] = [ 'id', 'first_name', 'last_name', 'email', 'phone', 'action'];
  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private connection: ConnectionService, private router: Router) { }

  ngOnInit(): void {
    this.get_all_data();
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  get_all_data() {
    this.connection.get_student_list().subscribe({
      next: (res) => {
        this.dataSource.data = res;
      },
      error: (err) => {
        console.error('Error fetching data:', err);
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  editStudent(id: number) {
    this.router.navigate(['/register', id]);
  }

  async deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      try {
        await this.connection.deleteStudent(id);
        alert('Student deleted successfully!');
        this.get_all_data();  // Refresh list
      } catch (err) {
        console.error('Error deleting student:', err);
      }
    }
  }


  
}
