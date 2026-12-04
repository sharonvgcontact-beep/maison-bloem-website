import { NextResponse, type NextRequest } from "next/server";

/*
  COMING SOON MODE
  ----------------
  While this is on, every visitor sees the "Coming Soon" page instead of the
  real site, and search engines are told not to index anything.

  To see the full site yourself, open any page with ?preview=<your key>, e.g.
    https://www.maisonbloem.co.uk/?preview=bloem-atelier-2026
  Your browser then remembers you for 30 days. To log out: ?preview=off

  The key can be changed without touching code: add an environment variable
  PREVIEW_KEY in Vercel (Settings → Environment Variables) and redeploy.

  LAUNCH DAY: set COMING_SOON to false below (or add SITE_LIVE=true in Vercel
  and redeploy). Nothing else needs to change.
*/
const COMING_SOON = true;

const PREVIEW_KEY = process.env.PREVIEW_KEY || "bloem-atelier-2026";
const COOKIE = "bloem_preview";

export function proxy(request: NextRequest) {
  if (!COMING_SOON || process.env.SITE_LIVE === "true") {
    return NextResponse.next();
  }

  const { searchParams } = request.nextUrl;
  const previewParam = searchParams.get("preview");

  // ?preview=<key> → remember this browser, then show the clean URL.
  // ?preview=off   → forget this browser.
  if (previewParam !== null) {
    const clean = request.nextUrl.clone();
    clean.searchParams.delete("preview");
    const res = NextResponse.redirect(clean);
    if (previewParam === PREVIEW_KEY) {
      res.cookies.set(COOKIE, PREVIEW_KEY, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    } else if (previewParam === "off") {
      res.cookies.delete(COOKIE);
    }
    return noIndex(res);
  }

  // Founder preview: show the real site, still hidden from Google.
  if (request.cookies.get(COOKIE)?.value === PREVIEW_KEY) {
    return noIndex(NextResponse.next());
  }

  // Everyone else: the Coming Soon page, on whatever URL they typed.
  const res = NextResponse.rewrite(new URL("/coming-soon", request.url));
  res.headers.set("Cache-Control", "no-store");
  return noIndex(res);
}

function noIndex(res: NextResponse) {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  // Run on everything except build assets, optimised images, the logo files,
  // the favicon, the Coming Soon background photo and the waitlist sign-up
  // API (the Coming Soon form needs it).
  matcher: [
    "/((?!_next/static|_next/image|logo/|favicon\\.ico|images/hero-waffle\\.jpg|api/newsletter).*)",
  ],
};
