<script>
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>About — Qambulance</title>
  <meta name="description" content="Meet Qambulance, an Android hospital finder made to help people explore nearby care." />
</svelte:head>

<section class="about-hero">
  <p class="eyebrow">People first. Always.</p>
  <h1>Urgency, warmth,<br /><em>and a little fire.</em></h1>
  <p>Qambulance is an Android app for finding nearby hospitals. It brings hospital search, place lookup, map and list views, and useful next-step actions together in one place.</p>
</section>

<section class="principles" aria-label="Qambulance principles">
  <article><span>01</span><h2>Start where you are</h2><p>Use device location if you want to, or search for a place that works as your starting point.</p></article>
  <article><span>02</span><h2>Explore your way</h2><p>Move between an interactive map and a list, and choose a map appearance that suits you.</p></article>
  <article><span>03</span><h2>Keep the project open</h2><p>Qambulance for Android is developed in the open. Browse its source and project details on GitHub.</p></article>
</section>

<div class="about-meta">
  <div><span>PLATFORM</span><strong>Android 9 and later</strong></div>
  <div><span>BUILT WITH</span><strong>Kotlin · Jetpack Compose · MapLibre</strong></div>
  <div><span>PROJECT</span><strong>Open source on GitHub</strong></div>
</div>

<div class="about-actions">
  <a class="button" href={`${resolve('/download')}/`}>Explore the Android app <span aria-hidden="true">→</span></a>
  <a class="quiet-link" href="https://github.com/Qambulance/Android" target="_blank" rel="noreferrer">View source on GitHub ↗</a>
</div>

<style>
  .about-hero { max-width: 770px; padding: 95px 0 75px; }
  .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; color: #ffb280; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .eyebrow::before { width: 22px; height: 1px; background: #ff7138; content: ''; }
  h1, h2 { font-family: 'Space Grotesk', sans-serif; }
  h1 { margin: 0; font-size: clamp(48px, 7vw, 78px); line-height: 1; letter-spacing: -4px; }
  h1 em { color: #ff7138; font-style: normal; }
  .about-hero > p:last-child { max-width: 590px; margin: 25px 0 0; color: #bba69b; font-size: 15px; line-height: 1.8; }
  .principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 13px; }
  .principles article { min-height: 190px; padding: 21px; border: 1px solid rgb(255 255 255 / 10%); border-radius: 16px; background: rgb(255 255 255 / 2%); }
  .principles article > span { color: #ff9662; font-size: 10px; font-weight: 700; }
  .principles h2 { margin: 25px 0 8px; font-size: 17px; }
  .principles p { margin: 0; color: #ad988d; font-size: 11px; line-height: 1.7; }
  .about-meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 45px 0; padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 10%); border-bottom: 1px solid rgb(255 255 255 / 10%); }
  .about-meta div { display: grid; gap: 9px; }
  .about-meta span { color: #ffad79; font-size: 9px; font-weight: 700; letter-spacing: 1px; }
  .about-meta strong { color: #e4d3ca; font-size: 11px; font-weight: 500; }
  .about-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 21px; margin-bottom: 80px; }
  .button { display: inline-flex; min-height: 48px; align-items: center; gap: 13px; padding: 0 16px; border-radius: 11px; color: #21120c; background: linear-gradient(135deg, #ff9a4a, #ff6533); font-size: 12px; font-weight: 700; text-decoration: none; }
  .quiet-link { color: #ffb280; font-size: 12px; text-decoration: none; }
  .quiet-link:hover { color: #fff8f1; }
  @media (max-width: 650px) {
    .about-hero { padding: 62px 0 48px; }
    h1 { letter-spacing: -3px; }
    .principles { grid-template-columns: 1fr; }
    .principles article { min-height: auto; }
    .principles h2 { margin-top: 15px; }
    .about-meta { grid-template-columns: 1fr; }
  }
</style>
