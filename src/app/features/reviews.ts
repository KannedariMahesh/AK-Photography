import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <section class="testimonials" aria-labelledby="reviews-heading">
      <div class="card-bar">
        <h1 id="reviews-heading">Testimonials</h1>
        <a class="source" [href]="listingUrl" target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
      </div>
      <div class="review-list">
        @for(review of reviews; track review.author; let i = $index){
        <article class="spread" [class.inactive]="i !== index()" [attr.inert]="i !== index() ? '' : null">
        <figure><img [src]="review.image" width="1200" height="1500" [alt]="review.imageAlt"><figcaption>Studio portfolio · {{review.imageTitle}}</figcaption></figure>
        <div class="review">
          <div class="review-head"><a [href]="review.profile || listingUrl" target="_blank" rel="noopener noreferrer">{{review.author}}</a>
            <span class="stars" aria-label="5 out of 5 stars">★★★★★</span></div>
          <blockquote>“{{review.quote}}”</blockquote>
        </div>
        </article>
        }
      </div>
      <div class="controls">
        <button type="button" aria-label="Previous testimonial" (click)="move(-1)">‹</button>
        <span aria-live="polite">Review {{index()+1}} of {{reviews.length}}</span>
        <button type="button" aria-label="Next testimonial" (click)="move(1)">›</button>
      </div>
    </section>
    <section class="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      @for(faq of faqs; track faq.question){
        <details><summary>{{faq.question}}</summary><p>{{faq.answer}}</p></details>
      }
      <a class="btn" routerLink="/enquire">Check availability ↗</a>
    </section>
  `,
  styles: `
    .testimonials {max-width:68rem;margin:0 auto 3rem;padding:0}
    .card-bar,.review-head {display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}
    .card-bar {padding-bottom:.85rem;border-bottom:1px solid var(--line)}
    .card-bar h1 {margin:0;color:inherit;font:600 clamp(1.65rem,3vw,2.8rem)/1.1 Georgia,serif}
    .review-list {display:grid;margin-top:1.25rem}
    .controls {display:flex;align-items:center;justify-content:center;gap:1rem;margin-top:.75rem}
    .controls button {width:44px;height:44px;padding:0;border-radius:50%;font-size:1.5rem}
    .spread.inactive {visibility:hidden}
    .spread {grid-area:1 / 1;display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.6fr);min-height:18rem;align-items:stretch;overflow:hidden;background:var(--surface);color:#fff7e5;border-radius:.75rem}
    figure {position:relative;margin:0;min-width:0;background:var(--surface)}
    figure img {position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
    figcaption,.source {font-size:.8rem}
    figcaption {position:absolute;inset:auto 0 0;padding:1.5rem .85rem .65rem;background:linear-gradient(transparent,#142126e6);color:white}
    .review {align-self:center;min-width:0;padding:clamp(1rem,3vw,2.25rem)}
    .review-head a {font:500 clamp(1.2rem,2vw,1.65rem)/1.2 Georgia,serif;text-decoration:none}
    .stars {color:#ffd296;white-space:nowrap;letter-spacing:.1em}
    blockquote {margin:1rem 0;font:1.05rem/1.55 Georgia,serif;white-space:pre-line;overflow-wrap:anywhere}
    @media(max-width:1024px){
      .spread.inactive {display:none}
      .spread {grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);min-height:15rem}
      .review {padding:clamp(1.2rem,3vw,2rem)}
      .review-head a {overflow-wrap:anywhere}
      .faq {max-width:68rem;margin:2.5rem auto}
      .faq details {padding:0}
      .faq summary {min-height:44px;padding:.9rem .25rem;line-height:1.45;font-weight:600;overflow-wrap:anywhere}
      .faq details p {margin:0;padding:.15rem .25rem 1.1rem;max-width:65ch}
    }
    @media(max-width:650px){
      .spread {grid-template-columns:minmax(0,1fr);min-height:0}
      figure img {position:static;height:auto;aspect-ratio:16/9;object-fit:contain}
      figcaption {position:static;background:var(--surface);padding:.35rem .75rem}
      .review {padding:1.1rem}
      blockquote {margin:.8rem 0 0;font-size:1rem}
      .card-bar {align-items:flex-start;flex-direction:column;gap:.35rem}
    }
    .btn {margin-top:1.5rem}
  `
})
export class Reviews {
  readonly index = signal(0);
  move(offset: number) { this.index.update(i => (i + offset + this.reviews.length) % this.reviews.length); }
  readonly listingUrl = 'https://www.google.com/search?q=ak+photography+ongole#lrd=0x3a4b01a3fe7bb5c5:0x7a6d0df3df8abaca,1';
  readonly reviews = [
    {
        "author": "bharathi pabba",
        "profile": "https://www.google.com/maps/contrib/107472270138071725161?hl=en-GB",
        "quote": "Number one photography in Ongole undoubtedly such good team and outcome was really make me feel so natural yet and brilliant thought of bringing best out of it…!\nThank you Ak photography Ongole\nWould love to work with you for all my wedding!",
        "image": "/images/wedding-archive-sunset.jpg",
        "imageAlt": "A couple beneath a golden sunset",
        "imageTitle": "Couple portraits"
    },
    {
        "author": "Sukanya Kitchen",
        "profile": "https://www.google.com/maps/contrib/103629497094484828081?hl=en-GB",
        "quote": "We were so happy with ak photography. We used ak photography for my son's dhoti function and  they did excellent job. These guys are friendly and flexible with  timing. They understand all requirements and very supportive. I highly  recommend photography to my friends and family members. Keep it up guys and thank you everything.",
        "image": "https://i.ytimg.com/vi/d-Q6rSbaW0I/hqdefault.jpg",
        "imageAlt": "Film cover for Vishal and Surya’s dhoti ceremony",
        "imageTitle": "Dhoti ceremony"
    },
    {
        "author": "Vivek G",
        "profile": "https://www.google.com/maps/contrib/100822055849747050941?hl=en-GB",
        "quote": "We had a wonderful experience with AK Photography for our baby shower! Their blend of candid and traditional photography was perfect—they beautifully captured both natural emotions and important family moments.\n\nWhat stood out the most was their patience and creativity. They made everyone feel comfortable and ensured no special moment was missed. The way they captured family interactions and genuine emotions was truly impressive.\n\nThe photo quality, editing, and overall presentation were excellent, and we were especially happy with the quick delivery. Every picture came out lively and full of memories we’ll cherish forever.\n\nHighly recommend AK Photography to anyone looking for a talented and reliable photographer!",
        "image": "https://i.ytimg.com/vi/yy4GR4c9ZlM/hqdefault.jpg",
        "imageAlt": "Film cover for Mounika’s baby shower",
        "imageTitle": "Sreemantham ceremony"
    },
    {
        "author": "Gayatri chowdary Mandapati",
        "profile": "https://www.google.com/maps/contrib/108582562974591826139?hl=en-GB",
        "quote": "Thank you for capturing our wedding so beautifully. Every photo and video feels natural and brings back all the happy memories. We're truly happy with your work..😊",
        "image": "/images/instagram-albums/DZXjWuhAjfu-1.jpg",
        "imageAlt": "Wedding portrait from the In golden light collection",
        "imageTitle": "In golden light"
    },
    {
        "author": "Rajesh Narravula",
        "profile": "https://www.google.com/maps/contrib/108682727456691096444?hl=en-GB",
        "quote": "Booked them for my sister's wedding & My wedding. Will book them for my cousin's weddings as well, fully satisfied with their outputs and worth the money.",
        "image": "/images/instagram-albums/DaskAQCAVmI-1.jpg",
        "imageAlt": "Wedding venue from The lit pavilion collection",
        "imageTitle": "The lit pavilion"
    },
    {
        "author": "naguri Upendra",
        "profile": "https://www.google.com/maps/contrib/100804341840268318113?hl=hi",
        "quote": "nayadupalam",
        "image": "/images/instagram-albums/DXiZXr6gc5n-1.jpg",
        "imageAlt": "Portrait from the Temple at dusk collection",
        "imageTitle": "Temple at dusk"
    },
    {
        "author": "pedamalla balaji",
        "profile": null,
        "quote": "The photography service exceeded my expectations. The photographer was punctual, professional, and had a great eye for detail. The quality of the photos was outstanding, capturing every moment perfectly. I would definitely recommend their services to others.",
        "image": "/images/instagram/De9T2YsDgpw.jpg",
        "imageTitle": "A bridal muse",
        "imageAlt": "Bridal portrait in red"
    },
    {
        "author": "Kandimalla Hari Krishna",
        "profile": null,
        "quote": "Ashok anna you did such an amazing job photographing our marriage! He made us feel so comfortable and was very professional. He really went above and beyond and we would highly recommend him. The photos are absolutely amazing. Thanks Ashok anna & AK photography,ongole.",
        "image": "/images/instagram-albums/DXJPIPoAWQ6-1.jpg",
        "imageTitle": "A quiet embrace",
        "imageAlt": "A close wedding portrait of a couple in red silk"
    },
    {
        "author": "chandra sekhar",
        "profile": null,
        "quote": "I engaged AK Photography for my wedding, and they executed an exceptional job capturing both photos and videos. Their team was not only professional and attentive but also adept at making everyone feel comfortable. The quality of their work surpassed my expectations, beautifully encapsulating the essence of our special day. I wholeheartedly recommend them!",
        "image": "/images/instagram/DdYyJYmAeCb.jpg",
        "imageTitle": "The haldi",
        "imageAlt": "Photograph from the studio’s haldi ceremony collection"
    },
    {
        "author": "Vedhasree Pedapati",
        "profile": null,
        "quote": "This team's photography and video editing skills are off the charts! They've got this knack for creativity that just blows your mind. Plus, they're as flexible as a gymnast, which really comes in handy when tackling projects. And don't even get me started on the image detailing – they don't miss a single pixel! Bottom line: their project output? Absolutely top-notch.",
        "image": "/images/instagram-albums/DXPXB4Bgb9l-1.jpg",
        "imageTitle": "Silk and emerald",
        "imageAlt": "Portrait featuring bright silk against a green backdrop"
    },
    {
        "author": "Sai kumar",
        "profile": null,
        "quote": "The Ak Photography team did an excellent job at our wedding reception! He was discreet but there to capture all the important and precious moments. We are very pleased with the quality of the pictures they took. We highly recommend Ak Photography! He really has an artistic touch that makes the pictures unique. Ak Photography is the best wedding photographer in Ongole.",
        "image": "/images/instagram-albums/DZH7HL-ARbA-1.jpg",
        "imageTitle": "Crimson and gold",
        "imageAlt": "Portrait of a couple framed by a crimson curtain and gold detailing"
    }
];
  readonly faqs = [
    { question: 'Where is the studio based?', answer: 'AK Photography is based in Ongole, Andhra Pradesh. Include your venue or city when you enquire so we can discuss coverage.' },
    { question: 'Which shoots can I enquire about?', answer: 'We cover weddings, couple shoots, portraits and event films. You can also ask about drone filming and pre-wedding or cover-song shoots.' },
    { question: 'Can I enquire before my date or venue is final?', answer: 'Yes. Choose “Date not finalised” or “Venue still deciding” on the enquiry form and share the details you already know.' },
    { question: 'How do I check availability?', answer: 'Send your shoot type, event details and preferred contact method through the enquiry form. The studio will confirm availability personally.' }
  ];
}
