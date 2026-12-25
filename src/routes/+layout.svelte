<script>
  import { resolve } from '$app/paths';
  import { page } from '$app/state';

  /** @type {Array<{ href: '/' | '/features' | '/how-it-works' | '/about', label: string }>} */
  const links = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/about', label: 'About' }
  ];
  /** @param {'/' | '/features' | '/how-it-works' | '/about' | '/download' | '/privacy-policy'} href */
  const pageHref = (href) => href === '/' ? resolve('/') : `${resolve(href)}/`;
</script>

<svelte:head>
  <meta name="description" content="Find nearby hospitals with Qambulance for Android." />
</svelte:head>

<div class="site-shell">
  <header class="site-header">
    <a class="brand" href={pageHref('/')} aria-label="Qambulance home">
      <img src="https://avatars.githubusercontent.com/u/352547987?v=4" alt="" />
      <span>q<span class="brand-accent">ambulance</span></span>
    </a>
    <nav aria-label="Main navigation">
      {#each links as link}
        <a href={pageHref(link.href)} aria-current={page.route.id === link.href ? 'page' : undefined}>
          {link.label}
        </a>
      {/each}
      <a class="nav-cta" href={pageHref('/download')}>Get the app <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main>
    <slot />
  </main>

  <footer class="site-footer">
    <a class="footer-brand" href={pageHref('/')}>Qambulance</a>
    <p>Care in motion. Made for the moments that matter.</p>
    <div class="footer-links">
      <a href={pageHref('/features')}>Explore features</a>
      <a href={pageHref('/download')}>Android app</a>
      <a href={pageHref('/privacy-policy')}>Privacy policy</a>
      <a href="https://github.com/Qambulance/Android" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    </div>
    <small>© {new Date().getFullYear()} Qambulance</small>
  </footer>
</div>

<style>
  :global(*) { box-sizing: border-box; }
  :global(html) { min-width: 320px; background: #17110e; scroll-behavior: smooth; }
  :global(body) {
    margin: 0;
    color: #fff8f1;
    font-family: 'DM Sans', sans-serif;
    background:
      radial-gradient(ellipse at 82% 18%, rgb(255 101 43 / 12%), transparent 34%),
      radial-gradient(ellipse at 8% 82%, rgb(255 156 56 / 8%), transparent 32%),
      #17110e;
  }
  :global(body::before) {
    position: fixed;
    z-index: -1;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E");
    content: '';
    opacity: .13;
    pointer-events: none;
  }
  :global(a) { color: inherit; }
  :global(a:focus-visible) { outline: 2px solid #ffb347; outline-offset: 4px; }
  :global(h1, h2, h3, .brand, .footer-brand) { font-family: 'Space Grotesk', sans-serif; }
  .site-shell { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
  .site-header {
    min-height: 88px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
    border-bottom: 1px solid rgb(255 255 255 / 10%);
  }
  .brand { display: flex; flex: 0 0 auto; align-items: center; gap: 11px; text-decoration: none; font-size: 19px; font-weight: 700; letter-spacing: -.7px; }
  .brand img { width: 40px; height: 40px; border-radius: 13px; object-fit: cover; }
  .brand-accent { color: #ff7138; }
  nav { display: flex; align-items: center; gap: clamp(15px, 2.4vw, 30px); }
  nav a, .footer-links a { color: #c0aaa0; text-decoration: none; font-size: 13px; transition: color .18s ease; }
  nav a:hover, nav a[aria-current='page'], .footer-links a:hover { color: #fff8f1; }
  nav .nav-cta {
    padding: 11px 15px;
    border: 1px solid rgb(255 142 84 / 35%);
    border-radius: 11px;
    color: #ffb280;
    background: rgb(255 113 56 / 8%);
    font-weight: 700;
  }
  nav .nav-cta:hover { color: #fff8f1; background: rgb(255 113 56 / 17%); }
  main { min-height: 62vh; }
  .site-footer {
    display: grid;
    grid-template-columns: 1fr 1.6fr auto;
    align-items: center;
    gap: 12px 30px;
    margin-top: 40px;
    padding: 27px 0 32px;
    border-top: 1px solid rgb(255 255 255 / 10%);
  }
  .footer-brand { font-size: 17px; font-weight: 700; text-decoration: none; }
  .site-footer p { margin: 0; color: #a99489; font-size: 12px; }
  .footer-links { display: flex; gap: 18px; }
  .footer-links a { font-size: 12px; }
  .site-footer small { grid-column: 1 / -1; color: #857168; font-size: 11px; }
  @media (max-width: 760px) {
    .site-shell { width: min(100% - 36px, 560px); }
    .site-header { min-height: auto; flex-wrap: wrap; gap: 16px; padding: 19px 0; }
    nav { width: 100%; justify-content: space-between; gap: 10px; }
    nav a { font-size: 12px; }
    nav .nav-cta { padding: 9px 10px; }
    .site-footer { grid-template-columns: 1fr auto; gap: 12px; }
    .site-footer p { grid-column: 1 / -1; }
    .footer-links { grid-column: 1 / -1; flex-wrap: wrap; }
  }
  @media (prefers-reduced-motion: reduce) {
    :global(html) { scroll-behavior: auto; }
    *, *::before, *::after { transition-duration: .01ms !important; }
  }
</style>
