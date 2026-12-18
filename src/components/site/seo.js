// Page-level openGraph objects replace the root one in Next.js, so every page spreads this in.
export const ogImages = [{ url: "/og.png", width: 1200, height: 630, alt: "Hey, I’m Christoffer. Ask and Rewind." }];
export const og = (extra) => ({ type: "website", siteName: "Christoffer Tan", locale: "en_US", images: ogImages, ...extra });
