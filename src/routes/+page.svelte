<script>
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>Qambulance — Find care near you</title>
  <meta name="description" content="Explore nearby hospitals on a map or in a list with Qambulance for Android." />
</svelte:head>

<section class="hero">
  <div class="hero-copy">
    <p class="eyebrow">Care in motion</p>
    <h1>When it matters,<br /><em>find your way.</em></h1>
    <p class="lead">
      Qambulance helps you find hospitals around you or a place you choose, with useful details and directions close at hand.
    </p>
    <div class="actions">
      <a class="button" href={`${resolve('/download')}/`}>Explore the Android app <span aria-hidden="true">↗</span></a>
      <a class="text-link" href={`${resolve('/features')}/`}>See what it can do <span aria-hidden="true">→</span></a>
    </div>
    <div class="quick-facts" aria-label="App highlights">
      <span><b>01</b> Map or list</span>
      <span><b>02</b> Search your way</span>
      <span><b>03</b> Android 9+</span>
    </div>
  </div>

  <div class="hero-art" aria-label="Illustration of the Qambulance hospital finder">
    <div class="map-grid"></div>
    <div class="map-label label-top"><i></i> Around this area</div>
    <div class="route"></div>
    <div class="map-pin pin-one"><span>+</span></div>
    <div class="map-pin pin-two"><span>+</span></div>
    <div class="map-pin pin-three"><span>+</span></div>
    <div class="you-pin"><span></span><b>You are here</b></div>
    <div class="place-card">
      <div class="hospital-icon">✚</div>
      <div><small>NEARBY HOSPITAL</small><strong>Find a place to start</strong><span>Map view · List view · Directions</span></div>
      <span class="card-arrow" aria-hidden="true">↗</span>
    </div>
    <div class="map-label label-bottom">A clearer next step</div>
  </div>
</section>

<section class="intro">
  <div>
    <p class="eyebrow">A little more care, every day</p>
    <h2>Find the information.<br /><em>Choose your next step.</em></h2>
  </div>
  <p>Browse hospital locations on an interactive map or a straightforward list. Search from your location, enter a place manually, then open details, call, or get directions when available.</p>
</section>

<section class="pathways" aria-label="Explore Qambulance">
  <a class="path-card" href={`${resolve('/features')}/`}>
    <span class="card-number">01 / FEATURES</span>
    <strong>Tools for finding nearby care</strong>
    <span>Maps, place search, useful hospital details, and more.</span>
    <span class="path-arrow" aria-hidden="true">↗</span>
  </a>
  <a class="path-card" href={`${resolve('/how-it-works')}/`}>
    <span class="card-number">02 / HOW IT WORKS</span>
    <strong>Start with a place</strong>
    <span>Use device location or search for a place to explore nearby hospitals.</span>
    <span class="path-arrow" aria-hidden="true">↗</span>
  </a>
  <a class="path-card" href={`${resolve('/download')}/`}>
    <span class="card-number">03 / GET THE APP</span>
    <strong>Take Qambulance with you</strong>
    <span>Explore the Android project and available releases on GitHub.</span>
    <span class="path-arrow" aria-hidden="true">↗</span>
  </a>
</section>

<style>
  .hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 5vw; min-height: 600px; padding: 72px 0 80px; }
  .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; color: #ffb280; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .eyebrow::before { width: 24px; height: 1px; background: #ff7138; content: ''; }
  h1 { margin: 0 0 24px; font-size: clamp(52px, 7vw, 82px); line-height: .99; letter-spacing: -5px; }
  h1 em, h2 em { color: #ff7138; font-style: normal; }
  .lead { max-width: 465px; margin: 0; color: #c0aaa0; font-size: 16px; line-height: 1.8; }
  .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 22px; margin-top: 29px; }
  .button { display: inline-flex; min-height: 51px; align-items: center; gap: 13px; padding: 0 18px; border-radius: 12px; color: #21120c; background: linear-gradient(135deg, #ff9a4a, #ff6533); box-shadow: 0 10px 30px rgb(255 103 50 / 20%); font-size: 13px; font-weight: 700; text-decoration: none; transition: transform .2s ease; }
  .button:hover { transform: translateY(-2px); }
  .text-link { color: #e8c7b5; font-size: 13px; text-decoration: none; }
  .text-link:hover { color: #fff8f1; }
  .quick-facts { display: flex; flex-wrap: wrap; gap: 23px; margin-top: 49px; color: #b69f93; font-size: 11px; }
  .quick-facts b { margin-right: 7px; color: #ff8752; font-family: 'Space Grotesk', sans-serif; }
  .hero-art { position: relative; min-height: 440px; overflow: hidden; border: 1px solid rgb(255 203 172 / 12%); border-radius: 28px; background: radial-gradient(ellipse at 49% 45%, rgb(255 122 58 / 13%), transparent 50%), linear-gradient(145deg, #261a15, #1d1512 70%); box-shadow: 0 30px 90px rgb(0 0 0 / 24%); }
  .map-grid { position: absolute; inset: 0; background-image: linear-gradient(32deg, transparent 47%, rgb(255 238 218 / 6%) 48%, rgb(255 238 218 / 6%) 49%, transparent 50%), linear-gradient(120deg, transparent 47%, rgb(255 238 218 / 5%) 48%, rgb(255 238 218 / 5%) 49%, transparent 50%); background-size: 145px 120px, 170px 160px; opacity: .75; }
  .map-grid::before, .map-grid::after { position: absolute; width: 150%; height: 1px; background: rgb(255 238 218 / 8%); content: ''; transform: rotate(-24deg); }
  .map-grid::before { top: 36%; left: -20%; }
  .map-grid::after { top: 68%; left: -15%; transform: rotate(17deg); }
  .route { position: absolute; top: 18%; left: 29%; width: 38%; height: 48%; border: 2px dashed rgb(255 139 83 / 63%); border-right-color: transparent; border-bottom-color: transparent; border-radius: 48% 0 0; transform: rotate(32deg); }
  .map-label { position: absolute; z-index: 1; padding: 9px 12px; border: 1px solid rgb(255 255 255 / 9%); border-radius: 9px; color: #d7c1b6; background: rgb(34 24 20 / 85%); font-size: 10px; }
  .label-top { top: 24px; left: 24px; }
  .label-top i { display: inline-block; width: 6px; height: 6px; margin-right: 5px; border-radius: 50%; background: #ff8350; }
  .label-bottom { right: 24px; bottom: 24px; }
  .map-pin { position: absolute; display: grid; width: 36px; height: 36px; place-items: center; border: 1px solid rgb(255 180 132 / 50%); border-radius: 50% 50% 50% 6px; color: #ffbb8e; background: #3a241c; box-shadow: 0 7px 22px rgb(0 0 0 / 25%); transform: rotate(-45deg); }
  .map-pin span { font-size: 15px; transform: rotate(45deg); }
  .pin-one { top: 28%; right: 20%; }
  .pin-two { top: 54%; left: 24%; transform: rotate(-45deg) scale(.8); }
  .pin-three { top: 23%; left: 46%; transform: rotate(-45deg) scale(.7); }
  .you-pin { position: absolute; top: 48%; left: 52%; display: flex; align-items: center; gap: 8px; color: #fff5eb; font-size: 10px; }
  .you-pin span { width: 12px; height: 12px; border: 3px solid #ff9b61; border-radius: 50%; background: #fff3e7; box-shadow: 0 0 0 7px rgb(255 135 75 / 14%), 0 0 25px rgb(255 118 58 / 48%); }
  .place-card { position: absolute; right: 7%; bottom: 19%; left: 7%; display: flex; align-items: center; gap: 13px; padding: 15px; border: 1px solid rgb(255 255 255 / 12%); border-radius: 15px; background: rgb(35 25 21 / 95%); box-shadow: 0 15px 40px rgb(0 0 0 / 28%); }
  .hospital-icon { display: grid; width: 42px; height: 42px; flex: 0 0 auto; place-items: center; border-radius: 12px; color: #ffb783; background: rgb(255 113 56 / 15%); font-size: 20px; }
  .place-card div:nth-child(2) { display: grid; gap: 3px; }
  .place-card small { color: #ffae75; font-size: 8px; font-weight: 700; letter-spacing: 1.1px; }
  .place-card strong { font-size: 12px; }
  .place-card span { color: #a99489; font-size: 9px; }
  .card-arrow { margin-left: auto; color: #ffb280; }
  .intro { display: grid; grid-template-columns: 1fr .8fr; align-items: end; gap: 70px; padding: 66px 0; border-top: 1px solid rgb(255 255 255 / 10%); }
  .intro .eyebrow { margin-bottom: 16px; }
  h2 { margin: 0; font-size: clamp(30px, 4vw, 46px); line-height: 1.12; letter-spacing: -2px; }
  .intro > p { max-width: 390px; margin: 0 0 5px; color: #b9a49a; font-size: 14px; line-height: 1.8; }
  .pathways { display: grid; grid-template-columns: repeat(3, 1fr); gap: 13px; padding-bottom: 70px; }
  .path-card { position: relative; display: flex; min-height: 195px; flex-direction: column; padding: 22px; border: 1px solid rgb(255 255 255 / 10%); border-radius: 17px; background: linear-gradient(145deg, rgb(255 255 255 / 4%), rgb(255 255 255 / 1%)); text-decoration: none; transition: border-color .2s, transform .2s; }
  .path-card:hover { transform: translateY(-3px); border-color: rgb(255 142 84 / 48%); }
  .card-number { margin-bottom: 25px; color: #ff9b66; font-size: 9px; font-weight: 700; letter-spacing: 1px; }
  .path-card strong { max-width: 220px; margin-bottom: 8px; font-family: 'Space Grotesk', sans-serif; font-size: 17px; }
  .path-card > span:nth-last-child(2) { max-width: 240px; color: #ad988d; font-size: 11px; line-height: 1.6; }
  .path-arrow { position: absolute; top: 18px; right: 19px; color: #ffae75; }
  @media (max-width: 760px) {
    .hero { grid-template-columns: 1fr; gap: 42px; min-height: auto; padding: 60px 0 58px; }
    h1 { font-size: clamp(52px, 13vw, 76px); letter-spacing: -3.5px; }
    .hero-art { min-height: 360px; }
    .quick-facts { gap: 14px; margin-top: 34px; }
    .intro { grid-template-columns: 1fr; gap: 18px; padding: 47px 0; }
    .pathways { grid-template-columns: 1fr; padding-bottom: 48px; }
    .path-card { min-height: 165px; }
  }
</style>
