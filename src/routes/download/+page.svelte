<script>
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>Get Qambulance — Android</title>
  <meta name="description" content="Explore Qambulance for Android, its source code, and releases on GitHub." />
</svelte:head>

<section class="download-hero">
  <div>
    <p class="eyebrow">Your next step</p>
    <h1>Qambulance,<br /><em>in your pocket.</em></h1>
    <p>Qambulance is built for Android 9 and later. Visit the project on GitHub to explore the source, setup details, and available releases.</p>
    <a class="button" href="https://github.com/Qambulance/Android/releases" target="_blank" rel="noreferrer">
      Explore Android releases <span aria-hidden="true">↗</span>
    </a>
    <a class="source-link" href="https://github.com/Qambulance/Android" target="_blank" rel="noreferrer">Browse the source repository <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-card">
    <img src="https://avatars.githubusercontent.com/u/352547987?v=4" alt="" />
    <span class="card-eyebrow">QAMBULANCE FOR ANDROID</span>
    <strong>Care in motion</strong>
    <p>Find nearby hospitals on a map or in a list.</p>
    <div class="card-rule"></div>
    <div class="spec"><span>Platform</span><b>Android 9+</b></div>
    <div class="spec"><span>Open source</span><b>GitHub</b></div>
  </div>
</section>

<aside class="release-note">
  <span class="note-icon">i</span>
  <p>Release availability is managed by the Android project. Follow its latest release notes for current install options and requirements.</p>
</aside>

<div class="more-links">
  <a href={`${resolve('/features')}/`}><span>EXPLORE</span><strong>What the app can do →</strong></a>
  <a href={`${resolve('/how-it-works')}/`}><span>GETTING STARTED</span><strong>How it works →</strong></a>
</div>

<style>
  .download-hero { display: grid; grid-template-columns: 1.2fr .8fr; align-items: center; gap: 70px; min-height: 560px; padding: 75px 0; }
  .eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 19px; color: #ffb280; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .eyebrow::before { width: 22px; height: 1px; background: #ff7138; content: ''; }
  h1 { margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: clamp(48px, 6vw, 70px); line-height: 1; letter-spacing: -4px; }
  h1 em { color: #ff7138; font-style: normal; }
  .download-hero > div:first-child > p:not(.eyebrow) { max-width: 490px; margin: 22px 0 25px; color: #bba69b; font-size: 14px; line-height: 1.8; }
  .button { display: inline-flex; min-height: 50px; align-items: center; gap: 13px; padding: 0 17px; border-radius: 11px; color: #21120c; background: linear-gradient(135deg, #ff9a4a, #ff6533); font-size: 12px; font-weight: 700; text-decoration: none; }
  .source-link { display: block; width: fit-content; margin-top: 17px; color: #ffb280; font-size: 11px; text-decoration: none; }
  .source-link:hover { color: #fff8f1; }
  .download-card { display: flex; flex-direction: column; align-items: flex-start; padding: 27px; border: 1px solid rgb(255 203 172 / 14%); border-radius: 21px; background: linear-gradient(145deg, rgb(255 255 255 / 5%), rgb(255 255 255 / 1%)); box-shadow: 0 25px 80px rgb(0 0 0 / 20%); }
  .download-card img { width: 55px; height: 55px; margin-bottom: 22px; border-radius: 17px; }
  .card-eyebrow { color: #ffad79; font-size: 9px; font-weight: 700; letter-spacing: 1.2px; }
  .download-card strong { margin-top: 7px; font-family: 'Space Grotesk', sans-serif; font-size: 22px; }
  .download-card p { margin: 6px 0 18px; color: #b09b90; font-size: 11px; }
  .card-rule { width: 100%; height: 1px; margin-bottom: 14px; background: rgb(255 255 255 / 10%); }
  .spec { display: flex; width: 100%; justify-content: space-between; margin: 6px 0; font-size: 10px; }
  .spec span { color: #a99489; }
  .spec b { color: #e5d4ca; font-weight: 500; }
  .release-note { display: flex; gap: 12px; align-items: center; padding: 16px; border: 1px solid rgb(255 255 255 / 8%); border-radius: 12px; color: #aa958a; background: rgb(255 255 255 / 2%); }
  .note-icon { display: grid; width: 21px; height: 21px; flex: 0 0 auto; place-items: center; border-radius: 50%; color: #ffb280; background: rgb(255 113 56 / 15%); font-size: 11px; }
  .release-note p { margin: 0; font-size: 10px; line-height: 1.7; }
  .more-links { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 14px 0 70px; }
  .more-links a { display: grid; gap: 9px; padding: 18px; border: 1px solid rgb(255 255 255 / 8%); border-radius: 13px; text-decoration: none; transition: border-color .2s; }
  .more-links a:hover { border-color: rgb(255 142 84 / 45%); }
  .more-links span { color: #ffad79; font-size: 9px; font-weight: 700; letter-spacing: 1px; }
  .more-links strong { font-size: 12px; }
  @media (max-width: 700px) {
    .download-hero { grid-template-columns: 1fr; gap: 34px; min-height: auto; padding: 59px 0 40px; }
    h1 { letter-spacing: -3px; }
    .download-card { max-width: 430px; }
  }
  @media (max-width: 450px) { .more-links { grid-template-columns: 1fr; } }
</style>
