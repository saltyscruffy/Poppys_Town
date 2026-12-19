# Poppy's Town: Amazon Appstore submission pack

Everything you need to copy into the Amazon Developer Console. Files referenced here are in this `store/` folder.

## Files to upload

| What | File |
|---|---|
| App file | `PoppysTown.aab` from the latest GitHub release (https://github.com/saltyscruffy/Poppys_Town/releases/latest). Amazon also accepts `PoppysTown.apk` if you prefer. |
| Small icon (114 × 114) | `icons/icon-114.png` |
| Large icon (512 × 512) | `icons/icon-512.png` |
| Screenshots (1920 × 1200, landscape) | `screenshots/01.png` to `screenshots/07.png` |
| Promo / featured image (1024 × 500) | `promo-1024x500.png` |
| Privacy policy URL | https://saltyscruffy.github.io/Poppys_Town/privacy.html (needs GitHub Pages switched on) |

Screenshots, in suggested order: 01 main menu, 02 the town, 03 trying on a gown in Dream Dresses, 04 fashion show runway with judges, 05 Duck Dash, 06 Ice Cream Catch, 07 the story intro.

## App details

**App title:** Poppy's Town

**Category:** Kids (or Games → Kids / Casual if Kids isn't offered in your region)

**Short description:**
Dress up Poppy, shop for outfits, play mini-games and win seasonal fashion shows!

**Long description:**
Welcome to Poppy's Town, a bright and friendly dress-up adventure made for young children.

Walk Poppy around her little town and visit the shops: Tee Party, Twirly Skirts, Dream Dresses, Happy Feet, Sparkle Box and the Hair Salon. Try on anything you like, pick your favourite colours and buy new clothes with the stars you earn.

Enter the Fashion Show! Dress up to match the theme, from Spring Picnic and Summer Beach to Spooky Halloween, Royal Ball and Christmas Party, then walk the runway while Judge Bunny, Judge Owl and Judge Kitty hold up their scores. Win shows to level up and unlock even more outfits.

Earn extra stars with fun mini-games:
• Ice Cream Catch: stack scoops as high as you can
• Duck Dash: tap the ducks in the pond
• Hopscotch Hop: remember where Poppy hops

Features:
• Over 130 clothes, shoes and sparkly accessories in 12 colours
• 8 seasonal fashion show challenges with a special show each season
• An animated story to start the adventure
• Save your favourite looks in the photo album
• Big buttons and simple controls, made for ages 4 to 7
• No ads, no in-app purchases and no internet needed

**Product feature bullets** (if asked for up to 5):
• Dress up Poppy with 130+ outfits and accessories
• Walk around town and visit six shops
• Seasonal fashion shows with friendly animal judges
• Three star-earning mini-games
• No ads, no purchases, works offline

**Keywords:** dress up, fashion, girls, kids, dolls, outfits, makeover, fashion show, stylist, shopping, princess, christmas, halloween, mini games, offline

## Content rating questionnaire (suggested answers)

Answer "None" for violence, scary content, nudity, sexual content, profanity, drugs, alcohol, tobacco, gambling and discrimination. The "Spooky Halloween" theme has friendly cartoon pumpkins and bats only, which is not frightening content.

Other questions:
- Does the app contain advertising? **No**
- In-app purchases? **No**
- Collects or shares personal information or location? **No**
- User-generated content, chat or social features? **No**
- Web browsing or account sign-in? **No**

## Target audience and privacy labels

- **Target audience:** children, ages 4 to 7 (also suitable for under 13s). This makes it a child-directed app under Amazon's COPPA policy. Poppy's Town complies because it has no ads and collects no data.
- **Privacy labels / data collection:** "This app does not collect any data." No data is shared with third parties. Progress is saved only on the device.

## Availability and pricing

- **Price:** Free
- **Countries:** All, or start with United Kingdom only
- **Devices:** Fire tablets (Fire OS). Leave Fire TV and Vega OS unticked; the game is designed for touch screens.

## Step by step in the Developer Console

1. Sign in at https://developer.amazon.com with your normal Amazon login and complete the free developer registration (name, address, agree to the distribution agreement). Payment and tax details are only needed for paid apps.
2. From the Dashboard, in the Amazon Appstore section, click **Add a New App**, choose Android / Fire OS, and enter the title "Poppy's Town".
3. **Upload your app file:** upload `PoppysTown.aab`. Untick devices other than Fire tablets.
4. **Target audience and content rating:** use the answers above.
5. **Appstore details:** paste the descriptions, keywords and category, upload the icons, screenshots and promo image, and add the privacy policy URL.
6. **Availability and pricing:** Free, choose countries.
7. Review the summary and click **Submit app**. Amazon emails you when the review finishes. If something is rejected, they tell you why so it can be fixed and resubmitted.

## Releasing updates

Every push to GitHub builds a new `PoppysTown.aab` with a higher version number. In the console, open the app, choose to add a new version, upload the newest `.aab` and submit.

## Before switching your niece to the store version

The store copy is signed by Amazon, so it can't install over the copy you installed yourself. Uninstall the current Poppy's Town from her tablet first, then install from the Appstore. Her progress will start fresh.
