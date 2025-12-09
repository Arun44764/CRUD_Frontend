import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ConnectionService {

  constructor(private http:HttpClient) { }
    httpUrl: any = 'http://localhost:3000';
    
   async push_data(obj:any){
      const resp = await this.http.post<any>(this.httpUrl + '/data', obj).toPromise().then(res => {
      return res;
    });
    return resp;
  }

  get_student_list() {
    return this.http.get<any[]>(this.httpUrl + '/data');
  }
  
  // READ - Get student by ID (for edit)
  async get_student_by_id(id: number) {
    const resp = await this.http.get<any>(`${this.httpUrl}/data/${id}`).toPromise();
    return resp;
  }

  // UPDATE - Update student by ID
  async update_student(id: number, obj: any) {
    const resp = await this.http.put<any>(`${this.httpUrl}/data/${id}`, obj).toPromise();
    return resp;
  }

  // DELETE - Delete student by ID
  async deleteStudent(id: number) {
    const resp = await this.http.delete<any>(`${this.httpUrl}/data/${id}`).toPromise();
    return resp;
  }
}


