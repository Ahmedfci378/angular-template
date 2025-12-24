import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  imgUrl =
    'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68c0df0a6b32833c22a185fd_burkard_meyendriesch_w3d8iazoi_i_unsplash_1_4x_1_1_2_11zon-p-800.webp';

  items = [
    {
      img: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68afaa582e355e8fbe0c3456_marco_da_oggiono_la_c_ne_inv_781_mr_322_1.webp',
      text:
        '"This artwork portrays Jesus at the last supper, surrounded by astonished and doubtful disciples"',
    },
    {
      img: 'https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b65240318d2e3340355dbf_1920px_leonardo_da_vinci_annunciazione_google_art_project_1%20(2).webp',
      text:
        '"This painting reveals a divine encounter, as the angel announces grace to mary, bathed in serenity, light, and sacred harmony"',
    },
  ];

  activeIndex = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const hero = document.querySelector('.hero') as HTMLElement;
    if (!hero) return;
   

    const rect = hero.getBoundingClientRect();
    const totalScroll = hero.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), totalScroll);

    const progress = scrolled / totalScroll;
    const zoom = 100 + Math.pow(progress, 1.3) * 15; // 100% → 115%
    hero.style.backgroundSize = `${zoom}%`;

    const totalItems = this.items.length + 1; // +1 للنص
    this.activeIndex = Math.min(
      Math.floor(progress * totalItems),
      totalItems - 1
    );

    // ====== تحكم العنوان ======
const itemsEls = document.querySelectorAll('.switch-item');

itemsEls.forEach((item, index) => {
  const rangeStart = index / totalItems;
  const rangeEnd = (index + 1) / totalItems;

  let localProgress =
    (progress - rangeStart) / (rangeEnd - rangeStart);

  localProgress = Math.max(0, Math.min(1, localProgress));

  // 👈 العكس: فوق ظاهر / تحت يختفي
  const visible = 1 - localProgress;

  // cinematic slow
  const eased = Math.pow(visible, 2.6);

  const title = item.querySelector('.intro-title') as HTMLElement;
  const desc = item.querySelector('.intro-desc') as HTMLElement;

  if (title) {
    const x = -180 + eased * 180;       // من الشمال لليمين
    const scale = 0.88 + eased * 0.12;  // zoom ناعم

    title.style.opacity = `${eased}`;
    title.style.transform = `
      translateX(${x}px)
      scale(${scale})
    `;
  }

  if (desc) {
    const d = Math.max(0, eased - 0.25);

    desc.style.opacity = `${d}`;
    desc.style.transform = `
      translateX(${-100 + d * 100}px)
    `;
  }
});

  }
}
