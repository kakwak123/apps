---
title: Release checklists
slug: /guides/release-checklist
description: Two checklists every Kakwak app and website is meant to go through before it goes public (added 2026-12-16, not yet used for a release) - twenty legal and compliance checks before a store release, and seventeen checks before a website launch.
---

# Release checklists

From now on, every Kakwak app is to run through the first list before it goes to the Google Play Store, and every website (this hub, the docs sites, an app's landing page) through the second before it launches. The plan is that an agent does the first pass on each item and I check what it found. *(Corrected 2026-12-17: this was written as if it were already the practice. The lists were added on 2026-12-16, no app has been released yet, and this hub was public before the second list existed and has not been taken through it.)* The notes say what "done" means for a small Android app made in Australia.

These are checklists, not legal advice. The links go to the official pages, which are the ones to read when an item really applies.

## Part 1: before an app is released

### Legal pages

- [ ] **1. Privacy policy**\
  A public web page (not a PDF) linked in Play Console and inside the app, matching what the [Data safety form](https://support.google.com/googleplay/android-developer/answer/10787469) says. Google Play requires one for [every app](https://support.google.com/googleplay/android-developer/answer/10144311), even one that collects nothing.
- [ ] **2. Terms of service**\
  A web page that says what the app does, what users may not do with it, and how to contact you, linked from the app and its store listing.
- [ ] **3. Refund policy**\
  State it even though Google Play takes the payment: Google [leaves refund policy to the developer](https://support.google.com/googleplay/android-developer/answer/2741495), and the Australian Consumer Law's [repair, replace, refund](https://www.accc.gov.au/business/problem-with-a-product-or-service-you-sold/repair-replace-refund-cancel) rights can't be written away. N/A for a free app with no purchases.
- [ ] **4. Cookie policy**\
  Usually N/A for the native app. Only matters for a web page or docs site that sets analytics or advertising cookies; N/A if there are no tracking cookies.
- [ ] **5. Cookie consent banner**\
  Same scope as item 4: only for websites that set tracking cookies (it matters most for visitors from the EU and UK). N/A if there are no tracking cookies.

### Data and consent

- [ ] **6. Check form consents**\
  Every sign-up or form says what it collects and why at the point of collection, and optional things (marketing emails, sharing) are opt-in, unticked by default.
- [ ] **7. No unnecessary data**\
  Each field and permission has a reason the app can't work without. [APP 3](https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-3-app-3-collection-of-solicited-personal-information) under the [Privacy Act 1988](https://www.legislation.gov.au/C2004A03712/latest) allows only what is reasonably necessary.
- [ ] **8. Audit third-party SDKs**\
  List every SDK and what data it sends where; the [Data safety form](https://support.google.com/googleplay/android-developer/answer/10787469) has to include data collected by SDKs, not just your own code.

### Honest selling

- [ ] **9. Remove dark patterns**\
  No pre-ticked boxes, hidden "close" buttons, fake timers or cancel flows that hide the way out. Google Play bans [deceptive behaviour](https://support.google.com/googleplay/android-developer/answer/9888077) and requires an [easy way to cancel subscriptions](https://support.google.com/googleplay/android-developer/answer/9900533).
- [ ] **10. Remove hidden fees**\
  The full price, including anything unavoidable, is shown before the user commits. Under the Australian Consumer Law the [total price must be shown](https://www.accc.gov.au/consumers/pricing/price-displays) as a single figure.
- [ ] **11. Remove fake reviews**\
  No made-up testimonials, ratings or "users love it" quotes on the store listing or website. The ACCC treats [fake or edited reviews](https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services) as misleading conduct.
- [ ] **12. Remove unsupported claims**\
  Every claim ("most accurate", "saves an hour a day", "unlimited") can be backed up, or it comes out. See the ACCC on [false or misleading claims](https://www.accc.gov.au/consumers/advertising-and-promotions/false-or-misleading-claims).

### Accessibility

- [ ] **13. Accessibility alt text**\
  Every icon and image that means something has a content description; decorative ones are marked as decorative. See Android's [accessibility guide](https://developer.android.com/guide/topics/ui/accessibility/apps).
- [ ] **14. Fix color contrast**\
  Text is at least 4.5:1 against its background (3:1 for large text); [Accessibility Scanner](https://support.google.com/accessibility/android/answer/6376570) checks this on a real screen.
- [ ] **15. Keyboard navigation**\
  The app works with TalkBack and with a keyboard or switch: every control can be reached and its focus is visible. On the web, everything works with Tab and Enter.

### Business and content

- [ ] **16. Add business details**\
  A working contact email on the store listing (Google Play [requires one](https://support.google.com/googleplay/android-developer/answer/10840893)) and on the support page, so users know who is behind the app.
- [ ] **17. Age consent for kids' data**\
  Either set the target audience to adults in [Play Console](https://support.google.com/googleplay/android-developer/answer/9867159), or follow the [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335) and, if US children under 13 may use it, [COPPA](https://www.ftc.gov/business-guidance/resources/childrens-online-privacy-protection-rule-six-step-compliance-plan-your-business).
- [ ] **18. Unsubscribe link in emails**\
  Any marketing email or SMS has a free, working unsubscribe that is acted on within five business days, as the [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest) requires ([ACMA guide](https://www.acma.gov.au/dealing-with-spam)). N/A if the app sends no marketing.
- [ ] **19. License fonts and images**\
  Every font, icon, image and sound has a licence that allows use in an app, recorded next to the asset. See Google Play's [intellectual property policy](https://support.google.com/googleplay/android-developer/answer/9888072).
- [ ] **20. Data deletion request**\
  If users can make an account: an in-app delete option plus a web page where anyone can ask for deletion, linked in the Data safety form. [Google Play requires both](https://support.google.com/googleplay/android-developer/answer/13327111).

*List adapted from a social media post about using Claude for compliance checks.*

## Part 2: before a website launches

For this hub, the docs sites and app landing pages. Several items come free with Docusaurus, which all of these sites use; the notes say what still needs checking.

### Getting the visitor to act

- [ ] **1. Analytics**\
  Google Analytics or a privacy-friendly alternative, or a decision to have none. If it sets cookies, items 4 and 5 of part 1 apply.
- [ ] **2. A clear call to action on the first screen**\
  The one thing you want visitors to do (install, read the guide, get in touch) is visible before scrolling, on a phone too.
- [ ] **3. A call-to-action button that stays put on mobile**\
  On a phone, the main button stays reachable while scrolling, without covering content.
- [ ] **4. Real use cases**\
  A section showing real situations the app is used in, with real screenshots, not stock photos.
- [ ] **5. An FAQ with five questions**\
  The five questions people actually ask, answered in a sentence or two each.
- [ ] **6. Stated response time**\
  The contact or support page says how soon you reply, and you keep to it.
- [ ] **7. A thank-you page after an enquiry**\
  After a form is sent, a page confirms it arrived and says what happens next. N/A if contact is by email link only.

### Being found and shared

- [ ] **8. Thumbnail for shared links (Open Graph image)**\
  A 1200 × 630 image shown when the link is shared. Docusaurus uses `themeConfig.image` for every page, or an `image` in a page's front matter.
- [ ] **9. A different title on every page**\
  Docusaurus builds each page's title from its front matter or first heading; check that no two pages share one.
- [ ] **10. A description for search results**\
  A `description` in each page's front matter. Docusaurus falls back to the first paragraph, so check pages that start with a table or an image.
- [ ] **11. Internal links between pages**\
  Every page links to at least one related page, and no page is reachable only from the navbar. Docusaurus fails the build on broken links when `onBrokenLinks` is `throw`.
- [ ] **12. Breadcrumbs**\
  Docusaurus shows them on docs pages that sit in a sidebar. A flat site with no sidebar can leave them off; a deep docs site should keep them.
- [ ] **13. A custom 404 page**\
  Docusaurus ships one. Check that it links back to the home page and reads like the rest of the site.
- [ ] **14. Image alt text**\
  Every meaningful image has alt text that says what it shows; decorative ones have empty alt text.
- [ ] **15. robots.txt**\
  Docusaurus doesn't make one. It only works at the root of the domain, so a site served from a subpath needs it in the root site's repository, with a line pointing to the sitemap Docusaurus builds.
- [ ] **16. Structured data**\
  A schema.org JSON-LD block (WebSite, Organization or SoftwareApplication) added through `headTags` in the Docusaurus config.
- [ ] **17. Privacy policy**\
  Linked from the footer of every page; the same policy as part 1, item 1.

The image this list came from had twenty numbered lines, but 18 to 20 were blank, so there are seventeen here.

*List adapted from a social media post.*
