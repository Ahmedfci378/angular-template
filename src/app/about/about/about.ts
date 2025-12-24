import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {

  imgUrl='https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b1205fa76899261b272d3e_europeana_5tk1f5vfdik_unsplash.webp';
  imgUrl2='https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68afcdcbbd1147e6ba4de809_europeana_yiffvwdcgu8_unsplash.webp';
  imgUrl3='https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68afcdca856a860bac454def_adrianna_geo_1rbg5ysi00c_unsplash.webp';
  imgUrl4='https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b1205fada1499449a33632_birmingham_museums_trust_zwe5polwkio_unsplash.webp';
  imgUrl5='https://cdn.prod.website-files.com/68ad5cdf65e2fb3ca48d8e30/68b1205fa8687d1549364d04_birmingham_museums_trust_g1z0cimyhvm_unsplash_1%20(2).webp';

  lightboxImg: string | null = null;

  openLightbox(img: string) {
    this.lightboxImg = img;
  }

  closeLightbox() {
    this.lightboxImg = null;
  }
}
