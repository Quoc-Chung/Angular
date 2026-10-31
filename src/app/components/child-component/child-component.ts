import { Component , Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-child-component',
  standalone: true,
  imports: [],
  templateUrl: './child-component.html',
  styleUrl: './child-component.css',
})
export class ChildComponent {
  // KHAI BÁO HAI THAM SỐ 
   @Input() title: string = '';
   @Input() age: number = 0;

   @Input() xinchao: string = '';

   tencuabo = "Từ Văn Sáng";

   @Output() messageEventThamSo = new EventEmitter<string>();

    // GỬI DỮ LIỆU TỪ COMPONENT CON LÊN COMPONENT CHA
    sendMessage() {
     this.messageEventThamSo.emit(`Con chào cha ${this.tencuabo}!`);
    } 
}
  