import { Component, Injectable, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
enum Gender {
  FEMALE, MALE
}
interface User {
  id: number;
  name: string;
  gender: Gender;
  email?: string;
  fullname: string;

  getFullName: () => void
}
/**
 * Đây là một Decorator trình trang trí, độc lập trả về giá trị true hoặc false 
 * @Component, @IjnectTable : @ 
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private fullName: string = "Tu Quoc Chung";
  private jopb: string = "Software Engineer";

  private greating: string = `Hello ${this.fullName}, you are a ${this.jopb}`;

  readonly count = signal(0);

  public age: number = 30;

  private isActive: boolean = true;
  private isActive2: boolean = true;

  public hobbies: string[] = ['Coding', 'Traveling', 'Cooking'];

  public thehien: boolean = this.isActive && !this.isActive2;

  private listNumbers: number[] = [1, 3, 4, 55]

  private listUser: Array<string> = ["Cam", "Táo", "Soài"]
  /**
   * Chạy khi component được khởi tạo
  */

  /**
   * Any cho phép sử dụng nhiều kiểu dữ liệu , không nên sử dụng nhiều vì nó làm mất đi tính lợi ích của kiểm tra tính trong typescript đi. 
   */
  concho: any = "Con chó"

  user1: User = {
    id: 1,
    name: "Quoc chung",
    gender: Gender.FEMALE,
    email: "Tuquocchung@gmail.com",
    fullname: "Từ Quôc Chung",

    getFullName: () => {
      console.log("FullName của người dùng:  BỐ MÀY ĐÂY ")

    }
  }

  title: string = "inject able "

  constructor(dataservice: DataService) {
    console.log(this.greating);
    console.log(`Tuổi : ${this.age}`);
    this.concho = 1
    console.log(this.listUser)

    console.log(this.concho)

    console.log("User của ngươi dùng", this.user1)

    console.log("User của người dùng: ", this.user1.getFullName())

    console.log("Data service: ", dataservice.getData())
  }

}



@Injectable({
  providedIn: 'root'
})
class DataService {
  getData: () => string[] = () => {
    return ["Xin chào chúng bạn học tốt"];
  }
}
