import { initPreloader } from './preloader.js';
import { initSmoothScroll } from './smooth-scroll.js';
import { initHeroGlow } from './hero-glow.js';
import { initNavLogo } from './nav-logo.js';
import { initNavMenu } from './nav-menu.js';
import { initLinkScribble } from './link-scribble.js';
import { initHeroStickers } from './hero-stickers.js';
import { initHeroSpotlight } from './hero-spotlight.js';
import { initHeroNotes } from './hero-notes.js';
import { initHeroIntro } from './hero-intro.js';
import { initHeroPin } from './hero-pin.js';
import { initShowreels } from './showreels.js';
import { initVideoModal } from './video-modal.js';
import { initExtraText } from './extra-text.js';
import { initTeam } from './team.js';
import { initAwards } from './awards.js';
import { initArticles } from './articles.js';
import { initGrid } from './grid.js';
import { initVacancies } from './vacancies.js';
import { initFooter } from './footer.js';
import './hero-stickers.css';
import './hero-spotlight.css';
import './hero-notes.css';
import './hero-intro.css';
import './showreels.css';
import './extra-text.css';
import './team.css';
import './awards.css';
import './articles.css';
import './grid.css';
import './vacancies.css';
import './footer.css';
import './nav-menu.css';

if (window.PRELOADER !== 'stroke') document.documentElement.classList.add('is-preloading');
initSmoothScroll();
initHeroGlow(document.querySelector('.hero__video'));
initNavLogo(document.querySelector('.nav__logo'));
initNavMenu(document.querySelector('.nav__burger'), document.querySelector('.menu-modal'));
initLinkScribble();
initHeroStickers(document.querySelector('.hero'));
initHeroSpotlight(document.querySelector('.hero'));
initHeroNotes(document.querySelector('.hero'));
initHeroIntro(document.querySelector('.hero'));
initHeroPin(document.querySelector('.hero'));
initShowreels(document.querySelector('.showreels'));
initExtraText(document.querySelector('.extra-text'));
initTeam(document.querySelector('.team'), document.querySelector('.team-modal'));
initAwards(document.querySelector('.awards'));
initArticles(document.querySelector('.articles'), document.querySelector('.article-modal'));
initGrid(document.querySelector('.grid'));
initVacancies(document.querySelector('.vacancies'));
initFooter(document.querySelector('.footer'));
initVideoModal(document.querySelector('.video-modal:not(.article-modal)'), document.querySelectorAll('.showreel[data-vimeo]'));

if (window.PRELOADER !== 'stroke') initPreloader(document.querySelector('.preloader'));

const warmLazyImages = () => {
  document.querySelectorAll('.showreel__img, .showreel-promo__img, .extra-text__icon').forEach((img) => {
    if (img.complete) return;
    const pre = new Image();
    pre.src = img.currentSrc || img.src;
    if (pre.decode) pre.decode().catch(() => {});
  });
};

if ('requestIdleCallback' in window) requestIdleCallback(warmLazyImages, { timeout: 2000 });
else setTimeout(warmLazyImages, 500);
