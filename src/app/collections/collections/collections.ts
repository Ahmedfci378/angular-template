import { Component, signal, ViewChild, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collections.html',
  styleUrls: ['./collections.css'],
})
export class Collections implements OnInit {
  @ViewChild('section', { static: true }) section!: ElementRef<HTMLDivElement>;

  progress = signal(0);
  currentIndex = signal(0);
  artistVisible = signal(false);

  items = [
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b295bf94b819313f2303d3_birmingham_museums_trust_frfaj_695du_unsplash%20(2).webp', alt: 'external super', title: 'External Super', subtitle: 'Echoes of timeless art' },
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b6aa45956c50ba03225be8_national_historical_museum_of_sweden_nhm_cvll0e7x73e_unsplash_1%20(1).webp', alt: 'divine strokes', title: 'Divine Strokes', subtitle: 'Faith etched in colors' },
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b6aa453b4f6ce0d45ba822_the_cleveland_museum_of_art_e6nxzhtbeo8_unsplash_1.webp', alt: 'sacred harmony', title: 'Sacred Harmony', subtitle: 'Harmony within sacred space' },
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b295be5e15888b0eca23e6_birmingham_museums_trust_mwsrej7bwhq_unsplash%20(1).webp', alt: 'celestial echoes', title: 'Celestial Echoes', subtitle: 'Whispers of divine beauty' },
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68afcdcbbd1147e6ba4de809_europeana_yiffvwdcgu8_unsplash.webp', alt: 'silent dialogues', title: 'Silent Dialogues', subtitle: 'Stories painted in silence' },
    { src: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b6aa45956c50ba03225be8_national_historical_museum_of_sweden_nhm_cvll0e7x73e_unsplash_1%20(1).webp', alt: 'timeless canvas', title: 'Timeless Canvas', subtitle: 'beyond strokes, eternal tales' }
  ];

  ngOnInit() {
    window.addEventListener('scroll', () => {

      /* ===== صور الكوليكشن ===== */
      const sectionEl = this.section.nativeElement;
      const scrollTop = window.scrollY;
      const sectionTop = sectionEl.offsetTop;
      const sectionHeight = sectionEl.offsetHeight - window.innerHeight;

      let scrollPercent = (scrollTop - sectionTop) / sectionHeight;
      scrollPercent = Math.min(Math.max(scrollPercent, 0), 1);

      const total = this.items.length;
      const index = Math.floor(scrollPercent * total);
      this.currentIndex.set(Math.min(index, total - 1));
      this.progress.set(scrollPercent * 100);

      /* ===== أنيميشن الفنان ===== */
      const artistSection = document.querySelector('.artist-section');
      if (artistSection) {
        const rect = artistSection.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.75;

        if (rect.top < triggerPoint) {
          this.artistVisible.set(true);
        }
      }
    });
  }

  getImageProgress(index: number): number {
    const total = this.items.length;
    const sectionEl = this.section.nativeElement;
  
    const scrollTop = window.scrollY;
    const sectionTop = sectionEl.offsetTop;
    const sectionHeight = sectionEl.offsetHeight - window.innerHeight;
  
    let scrollPercent = (scrollTop - sectionTop) / sectionHeight;
    scrollPercent = Math.min(Math.max(scrollPercent, 0), 1);
  
    const start = index / total;
    const end = (index + 1) / total;
  
    if (scrollPercent < start || scrollPercent > end) return 0;
  
    return (scrollPercent - start) / (end - start);
  }
  

  activeFaq = signal<number | null>(null);

faqs = [
  {
    question: 'What is the purpose of this art website?',
    answer: 'Our platform serves as a digital gallery that showcases classical and contemporary artworks, making art more accessible to everyone worldwide.'
  },
  {
    question: 'How can I feature my artwork here?',
    answer: 'You can reach out to us through the Contact Us section. Our team will review your submission and guide you through the collaboration process.'
  },
  {
    question: 'Can I request a custom curation?',
    answer: 'Absolutely. We welcome collaboration opportunities. Please fill out the contact form or email us directly for partnership inquiries.'
  },
  {
    question: 'Are all artworks free to use or download?',
    answer: 'Not all artworks are free to use. Some are in the public domain, while others are protected by copyright.'
  },
  {
    question: 'Do you collaborate with collectors?',
    answer: 'Yes. We partner with museums, art studios, and private collectors to showcase diverse collections and preserve artistic heritage.'
  }
];

toggleFaq(index: number) {
  this.activeFaq.set(this.activeFaq() === index ? null : index);
}


}
