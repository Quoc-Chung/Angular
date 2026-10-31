import { Component } from '@angular/core';
import {ChildComponent} from '../child-component/child-component';
@Component({
  selector: 'app-parent-component',
   standalone: true, 
  imports: [ChildComponent],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {
  // CÓ HAI GIÁ TRỊ NHƯ NÀY 
  userName = 'Từ Quốc Chung';
  userAge = 22;
  xinchao = `Xin chào các bạn mình là ${this.userName} và mình ${this.userAge} tuổi`;
  
  bien_nhan_du_lieu_tu_con: string = '';
  // NHẬN DỮ LIỆU TỪ THẰNG CON GỬI LÊN 

  receiveMessage(messageString: string) {
    this.bien_nhan_du_lieu_tu_con = messageString;
  }
}
