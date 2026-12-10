<script>
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>How it works — Qambulance</title>
  <meta name="description" content="Choose a search location, explore nearby hospitals, and open details or directions with Qambulance." />
</svelte:head>

<section class="page-intro">
  <p class="eyebrow">A simple way to start</p>
  <h1>Pick a place.<br /><em>Explore nearby.</em></h1>
  <p>Use the starting point that works for you, then browse hospitals in the format that feels clearest.</p>
</section>

<section class="steps" aria-label="How Qambulance works">
  <article class="step">
    <span class="step-number">01</span>
    <div><h2>Choose where to search</h2><p>Search around your current location, enter a location manually, or look up a place. Device location is optional.</p></div>
    <span class="step-art art-pin" aria-hidden="true">⌖</span>
  </article>
  <article class="step">
    <span class="step-number">02</span>
    <div><h2>Explore hospitals nearby</h2><p>See hospital markers on an interactive map or open the list view to scan the results.</p></div>
    <span class="step-art art-map" aria-hidden="true">▦</span>
  </article>
  <article class="step">
    <span class="step-number">03</span>
    <div><h2>Open details and decide</h2><p>View hospital details and launch available phone or directions actions from the app.</p></div>
    <span class="step-art art-arrow" aria-hidden="true">↗</span>
  </article>
</section>

<aside class="service-note">
  <span class="note-icon">✦</span>
  <div><strong>Connected to useful map services</strong><p>Hospital search uses the Qambulance backend. Place lookup uses Photon and OpenStreetMap. Map styles include OpenFreeMap, CARTO, and Esri satellite imagery; these features require an internet connection.</p></div>
</aside>

<div class="bottom-link"><a href={`${resolve('/features')}/`}>Take a closer look at all features <span aria-hidden="true">→</span></a></div>

<style>
  .page-intro { max-width: 690px; padding: 80px 0 45px; }
  .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 17px; color: #ffb280; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .eyebrow::before { width: 22px; height: 1px; background: #ff7138; content: ''; }
  h1, h2 { font-family: 'Space Grotesk', sans-serif; }
  h1 { margin: 0; font-size: clamp(48px, 7vw, 76px); line-height: 1; letter-spacing: -4px; }
  h1 em { color: #ff7138; font-style: normal; }
  .page-intro > p:last-child { max-width: 500px; margin: 20px 0 0; color: #bba69b; font-size: 15px; line-height: 1.7; }
  .steps { border-top: 1px solid rgb(255 255 255 / 10%); }
  .step { position: relative; display: grid; grid-template-columns: 65px 1fr 90px; align-items: center; gap: 22px; min-height: 150px; padding: 26px 8px; border-bottom: 1px solid rgb(255 255 255 / 10%); }
  .step-number { align-self: start; padding-top: 7px; color: #ff9662; font-size: 11px; font-weight: 700; letter-spacing: 1px; }
  .step h2 { margin: 0 0 8px; font-size: 21px; letter-spacing: -.6px; }
  .step p { max-width: 550px; margin: 0; color: #b29d92; font-size: 12px; line-height: 1.75; }
  .step-art { display: grid; width: 68px; height: 68px; place-items: center; border: 1px solid rgb(255 147 91 / 22%); border-radius: 20px; color: #ffad79; background: rgb(255 113 56 / 9%); font-size: 29px; }
  .art-map { border-radius: 50%; }
  .art-arrow { font-size: 31px; }
  .service-note { display: flex; gap: 14px; margin-top: 24px; padding: 19px; border: 1px solid rgb(255 255 255 / 8%); border-radius: 14px; background: rgb(255 255 255 / 2%); }
  .note-icon { display: grid; width: 34px; height: 34px; flex: 0 0 auto; place-items: center; border-radius: 11px; color: #ffad79; background: rgb(255 113 56 / 13%); }
  .service-note strong { font-size: 12px; }
  .service-note p { margin: 6px 0 0; color: #aa958a; font-size: 10px; line-height: 1.7; }
  .bottom-link { margin: 26px 0 70px; }
  .bottom-link a { color: #ffb280; font-size: 12px; text-decoration: none; }
  .bottom-link a:hover { color: #fff8f1; }
  @media (max-width: 600px) {
    .page-intro { padding: 58px 0 34px; }
    h1 { letter-spacing: -3px; }
    .step { grid-template-columns: 35px 1fr; gap: 12px; min-height: 140px; }
    .step-art { display: none; }
  }
</style>
