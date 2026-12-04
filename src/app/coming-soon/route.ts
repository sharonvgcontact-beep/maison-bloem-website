import { brand } from "@/content/brand";

/*
  The public "Coming Soon" page, shown by src/proxy.ts while the site is
  being finished. It is a standalone page (no nav or footer from the main
  site) so nothing of the unfinished site leaks through.
*/

const heroImage = "/_next/image?url=%2Fimages%2Fhero-waffle.jpg&w=1920&q=75";

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${brand.name} — Opening ${brand.launchYear} · ${brand.launchCity}</title>
<meta name="description" content="${brand.tagline}">
<meta property="og:title" content="${brand.name}">
<meta property="og:description" content="${brand.tagline}">
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Inter:wght@300;400&display=swap" rel="stylesheet">
<style>
  :root {
    --rosewood: #6b0b0c;
    --lemon: #fff8ca;
    --lemon-dim: rgba(255, 248, 202, 0.72);
    --lemon-faint: rgba(255, 248, 202, 0.28);
    --botticelli: #cde3e8;
    --coffee: #2d120d;
    --heading: "Fraunces", Georgia, serif;
    --sub: "Barlow", system-ui, sans-serif;
    --body: "Inter", system-ui, sans-serif;
    --ease: cubic-bezier(0.4, 0, 0.2, 1);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; }
  body {
    background: var(--coffee);
    color: var(--lemon);
    font-family: var(--body);
    font-weight: 300;
    -webkit-font-smoothing: antialiased;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
  }
  .backdrop {
    position: fixed; inset: 0; z-index: -1;
    background:
      linear-gradient(180deg, rgba(45,18,13,0.55) 0%, rgba(45,18,13,0.78) 55%, rgba(45,18,13,0.96) 100%),
      radial-gradient(120% 80% at 50% 0%, rgba(107,11,12,0.55) 0%, rgba(107,11,12,0) 70%),
      url("${heroImage}") center 40% / cover no-repeat;
    transform: scale(1.04);
    animation: settle 2.4s var(--ease) forwards;
  }
  @keyframes settle { to { transform: scale(1); } }

  main {
    flex: 1;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center;
    padding: clamp(3rem, 10vh, 6rem) 1.25rem 2.5rem;
    gap: 0;
  }
  .reveal { opacity: 0; transform: translateY(14px); animation: rise 1s var(--ease) forwards; }
  .d1 { animation-delay: .15s } .d2 { animation-delay: .35s } .d3 { animation-delay: .55s }
  .d4 { animation-delay: .75s } .d5 { animation-delay: .95s }
  @keyframes rise { to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .reveal, .backdrop { animation: none; opacity: 1; transform: none; }
  }

  .logo { width: min(300px, 70vw); height: auto; display: block; }

  .eyebrow {
    margin-top: clamp(2.25rem, 6vh, 3.5rem);
    display: flex; align-items: center; gap: .9rem;
    font-family: var(--sub); font-weight: 500;
    font-size: .74rem; letter-spacing: .32em; text-transform: uppercase;
    color: var(--botticelli);
  }
  .eyebrow::before, .eyebrow::after {
    content: ""; width: 2.25rem; height: 1px; background: var(--lemon-faint);
  }

  h1 {
    margin-top: 1.4rem;
    font-family: var(--heading); font-weight: 300;
    font-size: clamp(2.5rem, 6.4vw, 5rem);
    line-height: 1.04; letter-spacing: -0.015em;
    max-width: 14ch;
    font-variation-settings: "opsz" 144;
  }
  h1 em { font-style: italic; color: #ffffff; }

  .lede {
    margin-top: 1.4rem;
    max-width: 34rem;
    font-size: clamp(.98rem, 1.6vw, 1.08rem);
    line-height: 1.7;
    color: var(--lemon-dim);
  }

  form {
    margin-top: clamp(2rem, 5vh, 2.75rem);
    width: 100%; max-width: 30rem;
    display: flex; gap: .5rem;
    padding: .4rem;
    border: 1px solid var(--lemon-faint);
    border-radius: 999px;
    background: rgba(45, 18, 13, 0.45);
    backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    transition: border-color .3s var(--ease);
  }
  form:focus-within { border-color: var(--lemon-dim); }
  input {
    flex: 1; min-width: 0;
    background: transparent; border: 0; outline: 0;
    color: var(--lemon); font: inherit; font-size: .95rem;
    padding: .75rem 1.1rem;
  }
  input::placeholder { color: rgba(255, 248, 202, 0.45); }
  button {
    flex: none;
    border: 0; border-radius: 999px; cursor: pointer;
    background: var(--lemon); color: var(--rosewood);
    font-family: var(--sub); font-weight: 500;
    font-size: .74rem; letter-spacing: .2em; text-transform: uppercase;
    padding: .85rem 1.4rem;
    transition: background .25s var(--ease), transform .25s var(--ease);
  }
  button:hover { background: #ffffff; }
  button:active { transform: scale(.98); }
  button[disabled] { opacity: .6; cursor: default; }

  .status {
    min-height: 1.5rem; margin-top: .9rem;
    font-size: .88rem; color: var(--botticelli);
  }
  .status.error { color: #f2b8b0; }

  footer {
    padding: 1.75rem 1.25rem calc(1.75rem + env(safe-area-inset-bottom));
    display: flex; flex-wrap: wrap; justify-content: center; align-items: center;
    gap: .6rem 1.75rem;
    font-family: var(--sub); font-size: .72rem; letter-spacing: .22em; text-transform: uppercase;
    color: rgba(255, 248, 202, 0.55);
  }
  footer a { color: var(--lemon); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color .25s var(--ease); }
  footer a:hover { border-color: var(--lemon-dim); }

  @media (max-width: 480px) {
    form { flex-direction: column; border-radius: 1.4rem; padding: .5rem; }
    input { text-align: center; }
    button { padding: .95rem 1.4rem; }
  }
</style>
</head>
<body>
  <div class="backdrop" aria-hidden="true"></div>

  <main>
    <img class="logo reveal d1" src="/logo/maison-bloem-lemon.svg" alt="${brand.name}" width="300" height="46">

    <p class="eyebrow reveal d2">Opening ${brand.launchYear} · ${brand.launchCity}</p>

    <h1 class="reveal d3">Where sweetness meets <em>soul.</em></h1>

    <p class="lede reveal d4">
      Born in a grandmother’s kitchen in Brussels, imagined for the world.
      We are putting the finishing touches on our first home. Join the waitlist
      for opening news, early previews and an invitation to our very first guests.
    </p>

    <form class="reveal d5" id="waitlist" novalidate>
      <label for="email" style="position:absolute;left:-9999px">Email address</label>
      <input id="email" name="email" type="email" required autocomplete="email" placeholder="your@email.com">
      <button type="submit">Join the Waitlist</button>
    </form>
    <p class="status" id="status" role="status" aria-live="polite"></p>
  </main>

  <footer>
    <a href="${brand.social.instagram.url}" target="_blank" rel="noopener">Instagram ${brand.social.instagram.handle}</a>
    <a href="${brand.social.tiktok.url}" target="_blank" rel="noopener">TikTok</a>
    <a href="${brand.social.pinterest.url}" target="_blank" rel="noopener">Pinterest</a>
    <span>© ${new Date().getFullYear()} ${brand.name}</span>
  </footer>

  <script>
    (function () {
      var form = document.getElementById("waitlist");
      var input = document.getElementById("email");
      var status = document.getElementById("status");
      var button = form.querySelector("button");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = input.value.trim();
        status.className = "status";
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
          status.textContent = "Please enter a valid email address.";
          status.className = "status error";
          return;
        }
        button.disabled = true;
        button.textContent = "Sending…";
        fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email })
        }).then(function (res) {
          if (!res.ok) throw new Error();
          form.reset();
          status.textContent = "Merci — you are on the list. We will be in touch.";
        }).catch(function () {
          status.textContent = "Something went wrong. Please try again.";
          status.className = "status error";
        }).finally(function () {
          button.disabled = false;
          button.textContent = "Join the Waitlist";
        });
      });
    })();
  </script>
</body>
</html>`;

export function GET() {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
