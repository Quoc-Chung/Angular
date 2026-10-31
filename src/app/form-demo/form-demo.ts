import { NgIf , NgFor} from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-form-demo',
  imports: [FormsModule, NgIf, NgFor],
  templateUrl: './form-demo.html',
  styleUrl: './form-demo.css',
})
export class FormDemo {
  // 1. Text Input
  fullName: string = '';

  city: string = '';
  cities: string[] = ['Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Cần Thơ'];

  hobbies = {
    reading: false,
    music: false,
    sport: false,
  };

  gender: string = '';

  imagePreview: string | ArrayBuffer | null = null;
  selectedImageFile: File | null = null;

  selectedFile: File | null = null;

  // Xử lý khi chọn ảnh
  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedImageFile = input.files[0];

      // Đọc file để hiển thị preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(this.selectedImageFile);
    }
  }

  // Xử lý khi chọn file thường
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  // Xóa ảnh đã chọn
  removeImage() {
    this.imagePreview = null;
    this.selectedImageFile = null;
  }

  onSubmit() {
    const selectedHobbies = Object.keys(this.hobbies).filter((key) => (this.hobbies as any)[key]);

    console.log('Họ tên:', this.fullName);
    console.log('Thành phố:', this.city);
    console.log('Sở thích:', selectedHobbies);
    console.log('Giới tính:', this.gender);
    console.log('Ảnh:', this.selectedImageFile);
    console.log('File:', this.selectedFile);

    const formData = new FormData();
    formData.append('fullName', this.fullName);
    formData.append('city', this.city);
    formData.append('gender', this.gender);
    if (this.selectedImageFile) {
      formData.append('image', this.selectedImageFile);
    }
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }
    alert('Đã submit! Xem console để biết chi tiết.');
  }
}
