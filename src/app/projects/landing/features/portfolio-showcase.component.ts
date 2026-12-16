import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

interface PortfolioProject {
  readonly number: string;
  readonly client: string;
  readonly category: string;
  readonly headline: string;
  readonly description: string;
  readonly image: string;
  readonly imagePosition: string;
  readonly kind: 'estate' | 'mobility' | 'craft' | 'sport' | 'travel' | 'systems' | 'chat';
}

@Component({
  selector: 'landing-portfolio-showcase',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="portfolio" id="portfolio" aria-labelledby="portfolio-title" [class.portfolio--chat-only]="true">
      <div class="portfolio__heading">
        <p class="portfolio__eyebrow">ENVO <span>·</span> CHAT WORKSPACE</p>
        <h2 id="portfolio-title">CHAT, MADE<br /><span>TO FLOW.</span></h2>
        <p class="portfolio__intro"><span aria-hidden="true">◌</span> Real screens from ENVO Chat. Swipe through the app.</p>
      </div>

      <div class="portfolio__controls" aria-label="Chat screen carousel controls">
        <span class="portfolio__control-label">EXPLORE SCREENS</span>
        <button type="button" aria-label="Previous projects" [disabled]="activeProject === 0" (click)="move(-1)"><span aria-hidden="true">←</span></button>
        <button type="button" aria-label="Next projects" [disabled]="activeProject === projects.length - 1" (click)="move(1)"><span aria-hidden="true">→</span></button>
      </div>

      <div #track class="portfolio__track" role="region" aria-label="Selected digital projects, swipe or scroll horizontally" tabindex="0" (scroll)="updateActiveProject($event)" (pointerdown)="startDrag($event)" (pointermove)="drag($event)" (pointerup)="stopDrag()" (pointercancel)="stopDrag()" (pointerleave)="stopDrag()" (keydown)="handleKeydown($event)">
        @for (project of projects; track project.number; let index = $index) {
          <article class="portfolio-card" [class.portfolio-card--featured]="index === activeProject">
            <div class="phone" [class]="'phone phone--' + project.kind">
              <div class="phone__rim">
                <div class="phone__screen">
                  <div class="phone__status"><span>21:56</span><span class="phone__dynamic-island"></span><span>▂▅▇ <i>◕</i> ▰</span></div>
                  <div class="site" [class]="'site site--' + project.kind">
                    <div class="site__topbar"><span class="site__monogram">{{ project.client.slice(0, 1) }}</span><span class="site__wordmark">{{ project.client }}</span><span class="site__top-actions">♡　⌕　≡</span></div>
                    @if (project.kind === 'estate') {
                      <div class="site__photo"><img [src]="project.image" [style.object-position]="project.imagePosition" [alt]="project.description" loading="lazy" /><span class="site__shade"></span></div>
                      <div class="site__copy site__copy--over"><small>PROPERTY · HUNGARY</small><h3>{{ project.headline }}</h3><p>{{ project.description }}</p><span class="site__search">⌕　Explore exceptional homes　<span>→</span></span></div>
                    } @else if (project.kind === 'mobility') {
                      <div class="mobility-brand"><span>EV · READY FOR TOMORROW</span><h3>{{ project.headline }}</h3><p>{{ project.description }}</p><b>Find your charging point <i>→</i></b></div>
                      <div class="site__photo site__photo--car"><img [src]="project.image" [style.object-position]="project.imagePosition" [alt]="project.description" loading="lazy" /><span class="charge-orbit">⚡</span></div>
                      <div class="charge-metrics"><span><b>336</b>AC chargers</span><span><b>48</b>rapid stations</span><span><b>24/7</b>live status</span></div>
                    } @else if (project.kind === 'craft') {
                      <div class="site__photo site__photo--craft"><img [src]="project.image" [style.object-position]="project.imagePosition" [alt]="project.description" loading="lazy" /></div>
                      <div class="craft-copy"><small>HANDMADE WITH LOVE</small><h3>{{ project.headline }}</h3><p>{{ project.description }}</p><span>Explore the collection　→</span></div>
                    } @else if (project.kind === 'sport') {
                      <div class="sport-photo"><img [src]="project.image" [style.object-position]="project.imagePosition" [alt]="project.description" loading="lazy" /><span class="sport-score"><small>EUROPEAN CUP · FINAL</small><b>BUDAPEST　<span>02 : 00</span>　AMSTERDAM</b></span></div>
                      <div class="game-actions"><span>🏀 LIVE · PLAY BY PLAY</span><b>VIEW MATCH</b></div>
                    } @else if (project.kind === 'chat') {
                      <img class="chat-screenshot" [src]="project.image" [alt]="project.description" loading="lazy" />
                    } @else if (project.kind === 'travel') {
                      <div class="travel-label">CURATED GETAWAYS <span>↗</span></div>
                      <div class="travel-list">
                        <div class="travel-card"><img [src]="project.image" [style.object-position]="project.imagePosition" alt="A sunlit European destination" loading="lazy" /><span>ITALY · TUSCANY</span><b>Find your own somewhere.</b><small>From € 240 / night　↗</small></div>
                        <div class="travel-card travel-card--second"><img src="/portfolio-internest-travel.jpg" alt="A tropical hideaway in Thailand" loading="lazy" /><span>THAILAND · PHUKET</span><b>Slow mornings, warm water.</b><small>From € 310 / night　↗</small></div>
                      </div>
                    } @else {
                      <div class="systems-label">DIGITAL BOOKS <span>EDITOR’S PICK</span></div>
                      <div class="systems-copy"><small>BUILT FOR COMPLEXITY</small><h3>{{ project.headline }}</h3><p>{{ project.description }}</p></div>
                      <div class="systems-photo"><img [src]="project.image" [style.object-position]="project.imagePosition" [alt]="project.description" loading="lazy" /><span class="book-cover"><small>THE STORIES WE CARRY</small><b>Örökké lesz.</b><i>MAGYAR MENEDÉK KIADÓ</i></span></div>
                      <div class="systems-stat"><b>NEW</b><span>inspiring voices</span><b>240+</b><span>books to explore</span></div>
                    }
                    <div class="site__browser"><span class="browser-back">‹</span><span>{{ project.client.toLowerCase().replace(' ', '') }}.com</span><span>↻　···</span></div>
                  </div>
                  <div class="phone__home-indicator"></div>
                </div>
              </div>
            </div>
            <div class="portfolio-card__caption">
              <span class="portfolio-card__category">{{ project.category }} <i>·</i> {{ project.number }}</span>
              <span class="portfolio-card__client">{{ project.client }} <b aria-hidden="true">↗</b></span>
              <h3 class="portfolio-card__headline">{{ project.headline }}</h3>
              <p class="portfolio-card__description">{{ project.description }}</p>
            </div>
          </article>
        }
      </div>
      <div class="portfolio__bottom"><span class="portfolio__bottom-mark" aria-hidden="true">✳</span><span class="portfolio__bottom-primary">One workspace. Every conversation.</span><span class="portfolio__bottom-secondary">CHAT · CHANNELS · VIDEO</span></div>
      <span class="portfolio__sr-status" aria-live="polite" aria-atomic="true">Showing {{ projects[activeProject].client }}, project {{ activeProject + 1 }} of {{ projects.length }}</span>
    </section>
  `,
  styles: `
    :host { display:block; }
    .portfolio { position:relative; overflow:hidden; isolation:isolate; padding:clamp(3.5rem,5.4vw,5rem) 0 1.25rem; color:#f8faff; background:radial-gradient(ellipse at 57% 63%,rgb(13 48 106 / 62%),transparent 42%),radial-gradient(ellipse at 8% 100%,rgb(45 25 104 / 28%),transparent 38%),linear-gradient(112deg,#050a18 0%,#071127 55%,#050b1a 100%); scroll-margin-top:6rem; }
    .portfolio--chat-only .portfolio__heading,.portfolio--chat-only .portfolio__bottom { display:block; }
    .portfolio--chat-only .portfolio__heading { padding-top:.5rem; } 
    .portfolio--chat-only .portfolio__bottom { display:flex; width:min(100% - 4rem,88rem); align-items:center; margin:.45rem auto 0; font-size:.59rem; letter-spacing:.1em; }
    .portfolio--chat-only .portfolio__bottom-mark { display:grid; width:1.65rem; height:1.65rem; flex:0 0 auto; place-items:center; border:1px solid rgb(83 180 255 / 30%); border-radius:50%; background:rgb(26 95 163 / 20%); color:#73d9ff; font-size:.85rem; }
    .portfolio--chat-only .portfolio__bottom-primary { color:#d5e5ff; }
    .portfolio--chat-only .portfolio__bottom-secondary { margin-left:auto; color:#8599bb; }
    .portfolio--chat-only .portfolio__controls { top:8.5rem; right:max(calc((100vw - 88rem)/2),2rem); z-index:35; }
    .portfolio--chat-only .portfolio__track { z-index:30; }
    .portfolio--chat-only .portfolio-card__caption { padding-inline:.4rem; }
    .portfolio--chat-only .portfolio-card__category { color:#a5c1ef; font-size:.53rem; letter-spacing:.09em; }
    .portfolio--chat-only .portfolio-card__client { font-size:.95rem; letter-spacing:-.025em; } 
    .portfolio::before { position:absolute; z-index:-1; top:32%; left:10%; width:82%; height:66%; background-image:radial-gradient(circle,rgb(16 182 255 / 72%) 1px,transparent 1.55px); background-size:13px 13px; opacity:.42; mask-image:radial-gradient(ellipse at 52% 48%,#000 3%,rgb(0 0 0 / 75%) 25%,transparent 73%); content:''; pointer-events:none; }
    .portfolio::after { position:absolute; z-index:-1; inset:0; background:linear-gradient(90deg,rgb(4 8 19 / 76%),transparent 25%,transparent 82%,rgb(4 8 19 / 48%)); content:''; pointer-events:none; }
    .portfolio__heading { position:relative; z-index:2; width:min(100% - 4rem,88rem); margin:0 auto; }.portfolio__eyebrow { margin:0 0 .6rem; color:#72d7fa; font-size:.62rem; font-weight:750; letter-spacing:.17em; }.portfolio__eyebrow span { color:#8377f4; }.portfolio__eyebrow span:first-child { display:none; }.portfolio h2 { margin:0; color:#fbfcff; font-size:clamp(2.75rem,4.3vw,4rem); font-weight:800; letter-spacing:-.045em; line-height:.98; }.portfolio h2 span { color:#4f87ff; background:linear-gradient(105deg,#35aff1 0%,#6578fa 92%); background-clip:text; -webkit-text-fill-color:transparent; }.portfolio__intro { display:flex; align-items:center; gap:.55rem; margin:1.05rem 0 0; color:#f4f5fa; font-size:clamp(.93rem,1.5vw,1.18rem); }.portfolio__intro span { color:#05c8dc; font-size:1.4rem; }
    .portfolio__controls { position:absolute; z-index:35; top:2rem; right:max(calc((100vw - 88rem)/2),2rem); display:flex; align-items:center; gap:.7rem; }.portfolio__control-label { margin-right:.35rem; color:#91a8ca; font-size:.58rem; font-weight:750; letter-spacing:.13em; }.portfolio__controls button { display:grid; width:3.05rem; height:3.05rem; place-items:center; border:1px solid rgb(106 168 255 / 24%); border-radius:50%; background:linear-gradient(135deg,#168cf4,#2265eb); color:#fff; box-shadow:0 8px 23px rgb(11 95 236 / 28%); font:inherit; cursor:pointer; transition:transform .2s ease,box-shadow .2s ease,filter .2s ease; }.portfolio__controls button:first-of-type { border-color:rgb(71 207 255 / 55%); background:rgb(11 65 120 / 70%); box-shadow:0 0 0 3px rgb(23 181 247 / 15%),0 0 18px rgb(11 172 244 / 52%); }.portfolio__controls button:hover { transform:translateY(-2px); filter:brightness(1.15); box-shadow:0 10px 25px rgb(11 95 236 / 38%); }.portfolio__controls button span { font-size:1.18rem; }.portfolio__controls button:focus-visible,.portfolio__track:focus-visible { outline:3px solid #69dcff; outline-offset:4px; }
    .portfolio__track { --portfolio-card-width:clamp(13.3rem,18vw,17rem); position:relative; z-index:1; display:flex; align-items:center; gap:clamp(1.6rem,3.2vw,3.4rem); overflow-x:auto; overscroll-behavior-inline:contain; margin-top:1.3rem; padding:1.1rem calc((100% - var(--portfolio-card-width))/2) 1.5rem; scrollbar-width:none; scroll-snap-type:x mandatory; scroll-behavior:smooth; scroll-padding-inline:calc((100% - var(--portfolio-card-width))/2); -webkit-overflow-scrolling:touch; touch-action:pan-x pan-y; cursor:grab; }.portfolio__track:active { cursor:grabbing; }.portfolio__track::-webkit-scrollbar { display:none; }
    .portfolio-card { position:relative; flex:0 0 var(--portfolio-card-width); scroll-snap-align:center; transform:scale(.96); opacity:.94; transition:transform .45s cubic-bezier(.2,.75,.25,1),opacity .3s ease,filter .3s ease; filter:brightness(.83); user-select:none; -webkit-user-select:none; }.portfolio-card::before { position:absolute; z-index:3; top:16%; bottom:22%; left:-1rem; width:1px; background:linear-gradient(transparent,rgb(56 145 245 / 34%),transparent); content:''; }.portfolio-card--featured { transform:scale(1.025); opacity:1; filter:none; }.portfolio-card--featured .phone { border-color:#c7d8ef; }.portfolio__track.is-dragging { scroll-snap-type:none; user-select:none; }.portfolio__track.is-dragging .portfolio-card { pointer-events:none; }.phone { pointer-events:none; width:100%; padding:.25rem; border:1px solid rgb(186 203 230 / 42%); border-radius:2.85rem; background:linear-gradient(145deg,#131a27,#05070c 44%,#141925); box-shadow:0 28px 58px rgb(0 0 0 / 40%),inset 0 0 0 1px rgb(255 255 255 / 8%); transition:border-color .3s ease,box-shadow .3s ease; }.portfolio-card--featured .phone { border:2px solid #b9c8e3; padding:.26rem; box-shadow:0 0 0 2px rgb(131 180 255 / 22%),0 32px 68px rgb(0 0 0 / 52%),0 0 38px rgb(72 123 224 / 22%); }.phone__rim { padding:.2rem; border:1px solid rgb(255 255 255 / 8%); border-radius:2.62rem; background:#050608; }.phone__screen { position:relative; display:flex; aspect-ratio:.475; flex-direction:column; overflow:hidden; border-radius:2.4rem; background:#090d15; }.phone--chat .phone__status,.phone--chat .phone__home-indicator { display:none; }.site--chat { position:absolute; inset:0; padding:0; background:#fff; }.site--chat .site__topbar,.site--chat .site__browser { display:none; }.chat-screenshot { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:contain; object-position:top center; background:#f5f5f8; }.phone__status { position:absolute; z-index:6; top:.38rem; right:.85rem; left:.85rem; display:flex; height:1.15rem; align-items:center; justify-content:space-between; color:white; font-family:Arial,sans-serif; font-size:.48rem; font-weight:700; text-shadow:0 1px 3px rgb(0 0 0 / 35%); }.phone__status>span:last-child { font-size:.43rem; letter-spacing:-.1em; }.phone__status i { font-style:normal; }.phone__dynamic-island { position:absolute; top:.02rem; left:50%; width:4rem; height:1.1rem; transform:translateX(-50%); border-radius:1rem; background:#030405; }.phone--sport .phone__dynamic-island,.phone--estate .phone__dynamic-island,.phone--mobility .phone__dynamic-island,.phone--systems .phone__dynamic-island { display:none; }.phone--sport .phone__status,.phone--estate .phone__status,.phone--mobility .phone__status,.phone--systems .phone__status { justify-content:flex-start; padding-left:1.1rem; }.phone__home-indicator { position:absolute; z-index:7; bottom:.42rem; left:50%; width:5.6rem; height:.2rem; transform:translateX(-50%); border-radius:1rem; background:#fff; }.phone--craft .phone__home-indicator,.phone--travel .phone__home-indicator { background:#1b1a18; }
    .site { position:relative; display:flex; flex:1; flex-direction:column; overflow:hidden; padding:1.65rem .65rem 2.1rem; color:#fff; background:#101521; font-family:Inter,'Segoe UI',Arial,sans-serif; }.site__topbar { position:relative; z-index:3; display:flex; height:1.65rem; flex:0 0 auto; align-items:center; gap:.25rem; }.site__monogram { display:grid; width:1.2rem; height:1.2rem; place-items:center; border:1px solid currentColor; border-radius:.28rem; color:#d6bd98; font-family:Georgia,serif; font-size:.65rem; }.site__wordmark { overflow:hidden; color:#f1eee8; font-size:.52rem; font-weight:750; letter-spacing:.07em; text-overflow:ellipsis; text-transform:uppercase; white-space:nowrap; }.site__top-actions { margin-left:auto; color:rgb(255 255 255 / 84%); font-size:.65rem; white-space:nowrap; }.site__photo { position:absolute; inset:0; background:#16251d; }.site__photo img,.travel-card img,.systems-photo img { width:100%; height:100%; object-fit:cover; }.site__shade { position:absolute; inset:0; background:linear-gradient(180deg,rgb(5 10 12 / 50%),transparent 30%,rgb(5 10 12 / 18%) 43%,rgb(5 10 12 / 87%) 100%); }.site--estate .site__topbar { color:white; }.site__copy--over { position:relative; z-index:2; display:flex; flex:1; flex-direction:column; justify-content:flex-end; padding:0 .15rem 4.1rem; }.site__copy--over>small { color:#e6d7b9; font-size:.44rem; font-weight:750; letter-spacing:.1em; }.site__copy h3,.mobility-brand h3,.craft-copy h3,.systems-copy h3 { margin:.5rem 0; font-size:clamp(1.18rem,1.8vw,1.56rem); font-weight:600; letter-spacing:-.055em; line-height:1.04; }.site__copy p,.mobility-brand p,.craft-copy p,.systems-copy p { margin:.25rem 0; color:rgb(255 255 255 / 80%); font-size:.57rem; line-height:1.55; }.site__search { display:flex; align-items:center; justify-content:space-between; margin-top:1rem; padding:.62rem .7rem; border-radius:2rem; background:white; color:#504b48; font-size:.52rem; }.site__search span { display:grid; width:1.25rem; height:1.25rem; place-items:center; border-radius:50%; background:#d8b88d; color:white; font-size:.75rem; }
    .site--mobility { background:#051923; }.site__topbar,.mobility-brand,.systems-label,.systems-copy,.systems-stat { position:relative; z-index:2; }.site--mobility .site__wordmark { color:#58d8f5; }.mobility-brand { margin-top:1.3rem; text-align:center; }.mobility-brand>span { color:#29c8db; font-size:.4rem; font-weight:750; letter-spacing:.12em; }.mobility-brand h3 { margin:.65rem .1rem .45rem; font-size:1.32rem; text-transform:uppercase; }.mobility-brand p { color:#9db6c1; font-size:.51rem; }.mobility-brand>b { display:block; margin:1rem .2rem 0; padding:.58rem .35rem; background:linear-gradient(100deg,#04bed5,#107ded); color:#fff; font-size:.54rem; letter-spacing:.03em; }.mobility-brand>b i { margin-left:.3rem; font-style:normal; }.site__photo--car { inset:43% 0 16%; background:radial-gradient(ellipse at 55% 65%,#0c8eaa 0%,#05232e 28%,#04121d 100%); }.site__photo--car img { opacity:.72; mix-blend-mode:screen; }.charge-orbit { position:absolute; top:48%; right:22%; display:grid; width:2.4rem; height:2.4rem; place-items:center; border:1px solid #2ce8dc; border-radius:50%; color:#63fff0; box-shadow:0 0 0 .42rem rgb(0 220 210 / 11%),0 0 1rem #12d9d1; }.charge-metrics { display:flex; justify-content:space-around; margin-top:auto; padding:.65rem .12rem .4rem; border-top:1px solid rgb(80 231 221 / 20%); color:#9bb3c1; text-align:center; font-size:.39rem; }.charge-metrics span b { display:block; color:#39e0d2; font-size:.83rem; }
    .site--craft,.site--travel { background:#fbf8f1; color:#25231e; }.site--craft .site__monogram,.site--travel .site__monogram { color:#927b58; }.site--craft .site__wordmark,.site--travel .site__wordmark { color:#5f5245; }.site--craft .site__top-actions,.site--travel .site__top-actions { color:#534b40; }.site__photo--craft { top:12%; bottom:39%; background:#d4c2a8; }.site__photo--craft img { object-position:center 43%; }.craft-copy { position:relative; z-index:2; margin-top:auto; padding:.8rem .15rem .2rem; color:#38312a; background:#fff; }.craft-copy>small { color:#9d8660; font-size:.43rem; font-weight:750; letter-spacing:.1em; }.craft-copy h3 { margin:.45rem 0; color:#40372e; font-family:Georgia,serif; font-size:1.42rem; font-weight:500; }.craft-copy p { color:#777066; font-size:.53rem; }.craft-copy>span { display:inline-block; margin-top:.65rem; padding:.5rem .7rem; border-radius:2rem; background:#dec89e; color:#4d412e; font-size:.5rem; }
    .site--sport { padding-inline:.45rem; background:#150f11; }.site--sport .site__topbar { color:#efd0a0; }.site--sport .site__wordmark { color:#ffd794; }.sport-photo { position:relative; flex:1; min-height:12rem; margin:.3rem -.45rem; overflow:hidden; background:#281911; }.sport-photo>img { width:100%; height:100%; object-fit:cover; }.sport-score { position:absolute; top:.55rem; right:.35rem; left:.35rem; display:flex; flex-direction:column; gap:.35rem; padding:.45rem .35rem; background:rgb(15 14 17 / 86%); color:#f8e4c3; text-align:center; }.sport-score small { color:#ebc57f; font-size:.38rem; letter-spacing:.1em; }.sport-score>b { font-size:.38rem; }.sport-score>b span { color:#ffd26d; font-size:.75rem; }.game-score { position:relative; z-index:2; margin:.45rem -.45rem 0; padding:.5rem .4rem .42rem; border:1px solid rgb(255 191 93 / 35%); background:linear-gradient(110deg,#241913,#151718 48%,#183023); box-shadow:0 6px 18px rgb(0 0 0 / 36%); text-align:center; }.game-score>small { color:#ebc57f; font-size:.4rem; font-weight:800; letter-spacing:.14em; }.game-score>div { display:flex; justify-content:space-around; margin:.35rem 0; color:#eee4d2; font-size:.43rem; }.game-score>div b { display:grid; gap:.2rem; }.game-score>div i { color:#ffd26d; font-size:.95rem; font-style:normal; }.game-score>span { color:#ffab56; font-size:.4rem; letter-spacing:.1em; }.court { position:relative; flex:1; min-height:11rem; margin:.1rem -.45rem; overflow:hidden; border-top:2px solid rgb(255 191 106 / 52%); border-bottom:2px solid rgb(255 191 106 / 52%); background:repeating-linear-gradient(90deg,transparent 0 18%,rgb(255 255 255 / 4%) 19%,transparent 20%),linear-gradient(165deg,#47271b 0%,#b87937 23%,#3f271b 28%,#1c1717 52%,#9a5828 83%,#271813 100%); box-shadow:inset 0 0 2rem #080707; }.court::before { position:absolute; inset:12% 7%; border:1px solid rgb(255 223 169 / 78%); content:''; }.court__circle { position:absolute; top:50%; left:50%; width:37%; aspect-ratio:1; transform:translate(-50%,-50%); border:1px solid rgb(255 233 186 / 82%); border-radius:50%; }.court__key { position:absolute; top:24%; bottom:24%; left:5%; width:26%; border:1px solid rgb(255 229 185 / 78%); border-radius:0 50% 50% 0; }.court__hoop { position:absolute; top:48%; left:4%; display:grid; width:1.1rem; height:1.1rem; place-items:center; border:2px solid #ffb24d; border-radius:50%; color:#fff5d5; font-size:.9rem; box-shadow:0 0 10px #ff943a; }.court__player,.court__ball { position:absolute; display:grid; width:1.3rem; height:1.3rem; place-items:center; border:2px solid #f6e1b8; border-radius:50%; background:#1d9a71; color:white; font-size:.67rem; box-shadow:0 2px 6px #070707; }.court__player--one { top:42%; left:29%; background:#dc6333; }.court__player--two { top:58%; left:45%; }.court__player--three { top:31%; left:62%; background:#e58a39; }.court__ball { top:50%; left:19%; width:.6rem; height:.6rem; border:1px solid #fff; background:#e77c27; }.game-actions { display:flex; justify-content:space-between; margin-top:.45rem; color:#ffd792; font-size:.44rem; }.game-actions b { padding:.45rem .58rem; border-radius:.35rem; background:#f2b65c; color:#382416; font-size:.43rem; }
    .site--travel { background:#f7f5f0; }.travel-label { display:flex; justify-content:space-between; margin:.8rem 0 .35rem; color:#776751; font-size:.48rem; font-weight:800; letter-spacing:.1em; }.travel-list { display:grid; min-height:0; flex:1; grid-template-rows:1fr 1fr; gap:.55rem; overflow:hidden; }.travel-card { position:relative; min-height:0; overflow:hidden; border-radius:.55rem; background:#ddd0b7; }.travel-card img { position:absolute; inset:0; }.travel-card::after { position:absolute; inset:40% 0 0; background:linear-gradient(transparent,rgb(18 19 15 / 73%)); content:''; }.travel-card>span,.travel-card>b,.travel-card>small { position:absolute; z-index:2; left:.55rem; color:#fff; }.travel-card>span { top:.55rem; padding:.25rem .35rem; border-radius:1rem; background:rgb(28 30 27 / 54%); font-size:.4rem; letter-spacing:.05em; }.travel-card>b { bottom:1.45rem; font-size:.8rem; font-weight:600; }.travel-card>small { bottom:.56rem; color:rgb(255 255 255 / 82%); font-size:.43rem; }.travel-card--second { min-height:0; }.site--systems { background:#101629; }.systems-label { display:flex; justify-content:space-between; margin:.9rem 0 1.1rem; color:#88a4e5; font-size:.41rem; font-weight:750; letter-spacing:.07em; }.systems-label span { color:#58debd; }.systems-copy { padding:0 .18rem; }.systems-copy>small { color:#64d7df; font-size:.42rem; letter-spacing:.09em; }.systems-copy h3 { max-width:12rem; font-size:1.3rem; }.systems-copy p { color:#bac3d5; }.systems-photo { position:relative; flex:1; min-height:6rem; margin:.7rem -.65rem .5rem; overflow:hidden; }.systems-photo::after { position:absolute; inset:35% 0 0; background:linear-gradient(transparent,#101629); content:''; }.systems-photo img { opacity:.45; filter:brightness(.65); }.book-cover { position:absolute; inset:14% 17%; display:flex; flex-direction:column; justify-content:space-between; padding:.8rem .72rem; border:1px solid rgb(228 206 157 / 38%); background:linear-gradient(145deg,rgb(46 39 25 / 94%),rgb(17 23 34 / 92%)); box-shadow:0 .4rem 1rem rgb(0 0 0 / 34%); color:#e7d5ad; }.book-cover small { color:#9fc5c3; font-size:.4rem; letter-spacing:.1em; }.book-cover b { font-family:Georgia,serif; font-size:1.45rem; font-weight:500; }.book-cover i { color:#b5a578; font-size:.38rem; font-style:normal; letter-spacing:.11em; }.systems-stat { display:flex; align-items:baseline; gap:.22rem; color:#a5b0c9; font-size:.42rem; }.systems-stat b { margin-left:auto; color:#61d9d3; font-size:.78rem; }.systems-stat b:first-child { margin-left:0; }.site__browser { position:absolute; z-index:5; right:.5rem; bottom:.45rem; left:.5rem; display:flex; height:1.55rem; align-items:center; justify-content:space-between; padding:0 .45rem; border:1px solid rgb(255 255 255 / 15%); border-radius:2rem; background:rgb(25 29 37 / 83%); color:#f2f1ee; font-size:.42rem; box-shadow:0 2px 12px rgb(0 0 0 / 20%); backdrop-filter:blur(10px); }.site__browser>span:nth-child(2) { opacity:.86; }.site--craft .site__browser,.site--travel .site__browser { border-color:rgb(70 62 50 / 10%); background:rgb(255 255 255 / 90%); color:#554d42; }
    .portfolio-card__caption { display:flex; flex-direction:column; gap:.22rem; padding:.7rem .12rem .1rem; }.portfolio-card__category { color:#6bbde5; font-size:.48rem; font-weight:750; letter-spacing:.12em; text-transform:uppercase; }.portfolio-card__category i { padding-inline:.18rem; color:#7d73dd; font-style:normal; }.portfolio-card__client { display:flex; align-items:center; justify-content:space-between; color:#f1f3fa; font-size:.78rem; font-weight:650; }.portfolio-card__client b { display:grid; width:1.45rem; height:1.45rem; place-items:center; border:1px solid rgb(255 255 255 / 26%); border-radius:50%; color:#b7d8fc; font-size:.68rem; }.portfolio__bottom { display:flex; width:min(100% - 4rem,88rem); align-items:center; gap:.8rem; margin:1.05rem auto 0; color:rgb(195 208 233 / 57%); font-size:.48rem; font-weight:700; letter-spacing:.16em; }.portfolio__bottom i { width:2.2rem; height:1px; background:linear-gradient(90deg,#39c4e5,transparent); }.portfolio__bottom span:last-child { margin-left:auto; }.portfolio__sr-status { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
    @media (min-width:1500px) { .portfolio__track { --portfolio-card-width:clamp(15rem,17vw,19rem); gap:clamp(2.1rem,3vw,3.5rem); } }
    @media (max-width:760px) { .portfolio { padding-top:3rem; }.portfolio__heading { width:calc(100% - 2rem); }.portfolio__eyebrow { max-width:17rem; font-size:.53rem; }.portfolio h2 { font-size:clamp(2.8rem,9vw,3.6rem); }.portfolio__intro { max-width:26rem; margin-top:.75rem; padding-right:0; font-size:.85rem; }.portfolio--chat-only .portfolio__controls { top:4.5rem; right:1rem; gap:.4rem; }.portfolio--chat-only .portfolio__control-label { display:none; }.portfolio--chat-only .portfolio__controls button { width:2.35rem; height:2.35rem; }.portfolio__track { --portfolio-card-width:clamp(13.6rem,43vw,17rem); gap:1.25rem; margin-top:.8rem; padding:1rem calc((100% - var(--portfolio-card-width))/2) 1.3rem; scroll-padding-inline:calc((100% - var(--portfolio-card-width))/2); }.portfolio-card { transform:scale(.97); }.portfolio-card--featured { transform:scale(1); filter:none; }.phone__screen { aspect-ratio:.48; }.portfolio__bottom { width:calc(100% - 2rem); font-size:.42rem; letter-spacing:.09em; } }
    @media (max-width:520px) { .portfolio { padding:2.45rem 0 .85rem; }.portfolio__eyebrow { max-width:13rem; padding-right:0; font-size:.44rem; letter-spacing:.06em; line-height:1.55; }.portfolio h2 { font-size:2.5rem; }.portfolio__intro { max-width:19rem; padding-right:0; font-size:.72rem; line-height:1.4; }.portfolio--chat-only .portfolio__controls { top:3.4rem; right:1rem; gap:.35rem; }.portfolio--chat-only .portfolio__controls button { width:2.1rem; height:2.1rem; }.portfolio__track { --portfolio-card-width:min(69vw,16.8rem); gap:1rem; padding:1rem calc((100% - var(--portfolio-card-width))/2) 1rem; scroll-padding-inline:calc((100% - var(--portfolio-card-width))/2); }.portfolio-card--featured { transform:scale(1); filter:none; }.phone { border-radius:2.55rem; }.phone__rim { border-radius:2.35rem; }.phone__screen { border-radius:2.15rem; aspect-ratio:.49; }.portfolio__bottom { width:calc(100% - 2rem); gap:.48rem; font-size:.37rem; letter-spacing:.04em; }.portfolio__bottom i { width:1rem; flex:0 0 auto; }.portfolio--chat-only .portfolio__bottom { display:grid; width:calc(100% - 2rem); grid-template-columns:1.35rem minmax(0,1fr); column-gap:.55rem; row-gap:.12rem; justify-content:initial; margin-top:.65rem; font-size:.43rem; letter-spacing:.035em; white-space:normal; }.portfolio--chat-only .portfolio__bottom-mark { width:1.35rem; height:1.35rem; flex:0 0 auto; grid-row:span 2; }.portfolio--chat-only .portfolio__bottom-primary { font-size:.46rem; }.portfolio--chat-only .portfolio__bottom-secondary { margin:0; font-size:.39rem; text-align:left; } }
    .portfolio-card__headline { margin:.55rem 0 0; color:#f5f7ff; font-size:clamp(.95rem,1.15vw,1.12rem); font-weight:700; letter-spacing:-.025em; line-height:1.3; }
    .portfolio-card__description { margin:.32rem 0 0; color:#aebbd2; font-size:.75rem; line-height:1.55; }
    @media (max-width:760px) { .portfolio--chat-only .portfolio__controls { position:absolute; top:4.5rem; right:1rem; justify-content:flex-end; width:auto; margin:0; }.portfolio--chat-only .portfolio__intro { padding-right:0; }.portfolio--chat-only .portfolio__track { margin-top:.8rem; }.portfolio-card__description { font-size:.72rem; } }
    @media (max-width:520px) { .portfolio--chat-only .portfolio__controls { top:3.4rem; right:1rem; width:auto; margin:0; }.portfolio--chat-only .portfolio__bottom { display:grid; grid-template-columns:1.35rem minmax(0,1fr); column-gap:.55rem; row-gap:.12rem; align-items:center; margin-top:.7rem; white-space:normal; }.portfolio--chat-only .portfolio__bottom-mark { grid-row:span 2; }.portfolio--chat-only .portfolio__bottom-primary,.portfolio--chat-only .portfolio__bottom-secondary { margin:0; font-size:.42rem; text-align:left; letter-spacing:.045em; } }
    @media (prefers-reduced-motion:reduce) { .portfolio__track { scroll-behavior:auto; }.portfolio-card,.phone,.portfolio__controls button { transition:none; } }
  `,
})
export class PortfolioShowcaseComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected activeProject = 0;
  private dragStartX = 0;
  private dragStartScroll = 0;
  private dragging = false;

  protected readonly projects: readonly PortfolioProject[] = [
    { number: '01', client: 'ENVO Chat · Home', category: 'WORKSPACE OVERVIEW', headline: 'Your team, all in one place.', description: 'Start with a calm workspace home for teams, conversations, and quick actions.', image: '/8.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '02', client: 'ENVO Chat · Channel', category: 'TEAM CHANNELS', headline: 'Keep the whole team in sync.', description: 'Share project updates, code links, files, and quick voice notes in one channel.', image: '/6.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '03', client: 'ENVO Chat · Direct', category: 'DIRECT MESSAGES', headline: 'Make every conversation count.', description: 'A focused one-to-one chat with presence, pinned details, and file sharing.', image: '/2.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '04', client: 'ENVO Chat · Profile', category: 'PEOPLE & CONTEXT', headline: 'Know who you’re working with.', description: 'Find profile details, shared notes, and team context without leaving the chat.', image: '/7.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '05', client: 'ENVO Chat · Inbox', category: 'MESSAGES & MENTIONS', headline: 'Nothing important slips by.', description: 'A clear inbox brings messages, mentions, and recent activity into focus.', image: '/4.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '06', client: 'ENVO Chat · Settings', category: 'WORKSPACE SETTINGS', headline: 'Make your workspace yours.', description: 'Simple profile, appearance, and availability controls for every teammate.', image: '/1.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '07', client: 'ENVO Chat · Moderation', category: 'CHANNEL MODERATION', headline: 'Clear controls for shared spaces.', description: 'Archive, manage, and protect channels with thoughtful admin controls.', image: '/5.jpeg', imagePosition: 'center 50%', kind: 'chat' },
    { number: '08', client: 'ENVO Chat · Video', category: 'VIDEO & COLLABORATION', headline: 'Face-to-face, without the friction.', description: 'Move from a quick message to a video conversation in a single tap.', image: '/3.jpeg', imagePosition: 'center 50%', kind: 'chat' },
  ];

  protected move(direction: -1 | 1): void {
    const track = this.host.nativeElement.querySelector<HTMLElement>('.portfolio__track');
    const cards = track?.querySelectorAll<HTMLElement>('.portfolio-card');
    if (!track || !cards?.length) return;
    this.activeProject = Math.max(0, Math.min(cards.length - 1, this.activeProject + direction));
    const trackBounds = track.getBoundingClientRect();
    const cardBounds = cards[this.activeProject].getBoundingClientRect();
    const cardCenter = cardBounds.left + cardBounds.width / 2;
    const trackCenter = trackBounds.left + track.clientWidth / 2;
    const targetScroll = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, track.scrollLeft + cardCenter - trackCenter));
    track.scrollTo({ left: targetScroll, behavior: 'smooth' });
  }

  protected startDrag(event: PointerEvent): void {
    const track = event.currentTarget as HTMLElement;
    if (event.pointerType === 'touch' || (event.target as HTMLElement).closest('button')) return;
    this.dragging = true;
    this.dragStartX = event.clientX;
    this.dragStartScroll = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if (!this.dragging) return;
    const track = event.currentTarget as HTMLElement;
    track.scrollLeft = this.dragStartScroll - (event.clientX - this.dragStartX) * 1.15;
  }

  protected stopDrag(): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.host.nativeElement.querySelector('.portfolio__track')?.classList.remove('is-dragging');
  }

  protected updateActiveProject(event: Event): void {
    const track = event.currentTarget as HTMLElement;
    if (track.scrollWidth <= track.clientWidth) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = this.activeProject;
    let nearestDistance = Number.POSITIVE_INFINITY;
    track.querySelectorAll<HTMLElement>('.portfolio-card').forEach((card, index) => {
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - center);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });
    if (nearestIndex !== this.activeProject) this.activeProject = nearestIndex;
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.move(1);
    else if (event.key === 'ArrowLeft') this.move(-1);
    else return;
    event.preventDefault();
  }
}
