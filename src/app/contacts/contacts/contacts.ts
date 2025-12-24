import { CommonModule } from '@angular/common';
import { AfterViewInit, Component,effect,ElementRef, signal, ViewChild } from '@angular/core';

@Component({
  selector: 'app-contacts',
  imports: [CommonModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts implements AfterViewInit {

  showTitle = signal(false);

  @ViewChild('leftImg', { static: true }) leftImg!: ElementRef<HTMLImageElement>;
  @ViewChild('rightImg', { static: true }) rightImg!: ElementRef<HTMLImageElement>;
  ngAfterViewInit(): void {
    setTimeout(() => {


      this.leftImg.nativeElement.classList.add('enter');
      this.rightImg.nativeElement.classList.add('enter');

    }, 300);
  }


  // signal للـ transform الحالي
  heroTransform = signal('skewY(12deg) translateY(30px)');

  constructor() {
    // نستخدم effect لتحديث transform تلقائيًا عند showTitle=true
    effect(() => {
      if (this.showTitle()) {
        // تأخير بسيط للتأكد من التحميل
        setTimeout(() => {
          this.heroTransform.set('skewY(0deg)');
        }, 50);
      }
    });

    // نفعل showTitle بعد تحميل المكون
    setTimeout(() => {
      this.showTitle.set(true);
    }, 200);
  }
  
  
  showModal = false;

openModal() {
  this.showModal = true;
}

closeModal() {
  this.showModal = false;
}

  
}