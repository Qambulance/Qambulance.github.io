<script>
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>Features — Qambulance</title>
  <meta name="description" content="Explore maps, hospital search, details, directions, and map customisation in Qambulance for Android." />
</svelte:head>

<section class="page-intro">
  <p class="eyebrow">The toolkit</p>
  <h1>More clarity.<br /><em>Less searching.</em></h1>
  <p>Choose how to explore, where to start, and what details you need along the way.</p>
</section>

<section class="feature-grid" aria-label="Qambulance features">
  <article class="feature feature-large">
    <span class="feature-index">01</span>
    <div class="feature-icon">⌖</div>
    <h2>Map or list, your call</h2>
    <p>See nearby hospital markers on an interactive map, or switch to a list to scan locations at a glance.</p>
    <div class="mini-map" aria-hidden="true"><i></i><i></i><i></i><b>+</b></div>
  </article>
  <article class="feature">
    <span class="feature-index">02</span>
    <div class="feature-icon">⌕</div>
    <h2>Search around a place</h2>
    <p>Use your device location when you choose, enter a location manually, or look up a place to search around it.</p>
  </article>
  <article class="feature">
    <span class="feature-index">03</span>
    <div class="feature-icon">↗</div>
    <h2>Useful details, close by</h2>
    <p>Open a hospital's details and use available calling or directions actions.</p>
  </article>
  <article class="feature">
    <span class="feature-index">04</span>
    <div class="feature-icon">◐</div>
    <h2>Make the map yours</h2>
    <p>Choose road, light, dark, or satellite map styles and configure map controls.</p>
  </article>
  <article class="feature">
    <span class="feature-index">05</span>
    <div class="feature-icon">✳</div>
    <h2>Pick a look you like</h2>
    <p>Ten theme options, including the ability to follow your device's system appearance.</p>
  </article>
</section>

<aside class="note">
  <span class="note-symbol">i</span>
  <p>Hospital search uses the Qambulance backend. Place search uses Photon and OpenStreetMap. Map styles are provided by OpenFreeMap and CARTO; satellite imagery is provided by Esri. Internet access is required for these services.</p>
</aside>

<div class="page-cta">
  <p class="eyebrow">Ready when you are</p>
  <h2>Explore the app and its source.</h2>
  <a class="button" href={`${resolve('/download')}/`}>See download options <span aria-hidden="true">→</span></a>
</div>

<style>
  .page-intro { max-width: 700px; padding: 80px 0 45px; }
  .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 17px; color: #ffb280; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .eyebrow::before { width: 22px; height: 1px; background: #ff7138; content: ''; }
  h1, h2 { font-family: 'Space Grotesk', sans-serif; }
  h1 { margin: 0; font-size: clamp(48px, 7vw, 76px); line-height: 1; letter-spacing: -4px; }
  h1 em { color: #ff7138; font-style: normal; }
  .page-intro > p:last-child { max-width: 510px; margin: 20px 0 0; color: #bba69b; font-size: 15px; line-height: 1.7; }
  .feature-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 14px; }
  .feature { position: relative; grid-column: span 3; min-height: 236px; overflow: hidden; padding: 25px; border: 1px solid rgb(255 255 255 / 10%); border-radius: 17px; background: linear-gradient(145deg, rgb(255 255 255 / 4%), rgb(255 255 255 / 1%)); }
  .feature-large { grid-column: span 6; min-height: 235px; }
  .feature-index { position: absolute; top: 24px; right: 25px; color: #a38b7e; font-size: 10px; }
  .feature-icon { display: grid; width: 40px; height: 40px; place-items: center; border: 1px solid rgb(255 143 84 / 22%); border-radius: 12px; color: #ffad79; background: rgb(255 113 56 / 10%); font-size: 20px; }
  .feature h2 { margin: 20px 0 9px; font-size: 19px; letter-spacing: -.5px; }
  .feature p { max-width: 440px; margin: 0; color: #b39e93; font-size: 12px; line-height: 1.75; }
  .feature-large p { max-width: 470px; }
  .mini-map { position: absolute; top: 25px; right: 30px; width: 190px; height: 180px; border: 1px solid rgb(255 255 255 / 9%); border-radius: 48%; background: repeating-linear-gradient(45deg, transparent 0 23px, rgb(255 238 218 / 7%) 24px, transparent 25px 48px); }
  .mini-map i { position: absolute; display: block; width: 12px; height: 12px; border: 3px solid #ff955d; border-radius: 50%; background: #342119; box-shadow: 0 0 0 5px rgb(255 113 56 / 12%); }
  .mini-map i:nth-child(1) { top: 27%; left: 32%; }
  .mini-map i:nth-child(2) { top: 57%; left: 60%; }
  .mini-map i:nth-child(3) { top: 38%; left: 74%; }
  .mini-map b { position: absolute; top: 44%; left: 47%; color: #ffb280; font-size: 22px; }
  .note { display: flex; gap: 13px; margin-top: 20px; padding: 17px; border: 1px solid rgb(255 255 255 / 8%); border-radius: 13px; color: #aa958a; background: rgb(255 255 255 / 2%); }
  .note-symbol { display: grid; width: 20px; height: 20px; flex: 0 0 auto; place-items: center; border-radius: 50%; color: #ffb280; background: rgb(255 113 56 / 15%); font-size: 11px; }
  .note p { margin: 0; font-size: 10px; line-height: 1.7; }
  .page-cta { display: flex; align-items: center; justify-content: space-between; gap: 25px; margin: 64px 0 70px; padding: 27px; border: 1px solid rgb(255 133 67 / 17%); border-radius: 17px; background: linear-gradient(110deg, rgb(255 113 56 / 9%), rgb(255 255 255 / 2%)); }
  .page-cta .eyebrow { margin-bottom: 9px; }
  .page-cta h2 { margin: 0; font-size: 22px; }
  .button { display: inline-flex; min-height: 46px; flex: 0 0 auto; align-items: center; gap: 10px; padding: 0 15px; border-radius: 10px; color: #21120c; background: linear-gradient(135deg, #ff9a4a, #ff6533); font-size: 12px; font-weight: 700; text-decoration: none; }
  @media (max-width: 640px) {
    .page-intro { padding: 58px 0 34px; }
    h1 { letter-spacing: -3px; }
    .feature, .feature-large { grid-column: span 6; min-height: auto; padding: 22px; }
    .feature-large { padding-bottom: 150px; }
    .mini-map { top: auto; right: 23px; bottom: -34px; width: 150px; height: 140px; }
    .page-cta { align-items: flex-start; flex-direction: column; margin: 45px 0; padding: 22px; }
  }
</style>
