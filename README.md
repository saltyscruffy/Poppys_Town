# Poppy's Town

A dress-up adventure game for young children, in a single HTML file. All characters, clothes and places are original.

## Play
Open `index.html` in a modern browser. Progress is saved in that browser. With GitHub Pages turned on, it plays at https://saltyscruffy.github.io/Poppys_Town/

## What's in it
- A small town to walk around: tap the ground to walk, walk into a door to go inside
- Poppy's House (wardrobe, photos, saved looks), a Hair Salon and six shops: Tee Party, Twirly Skirts, Dream Dresses, Happy Feet, Sparkle Box
- About 130 clothes and accessories, each recolourable, bought with stars
- Fashion shows with 8 seasonal challenges (Spring, Summer, Pop Star Party, Autumn, Snow Day, Halloween, Royal Ball, Christmas), three animal judges and four rival girls
- Levels from fashion-show XP unlock more clothes and challenges; the current season's show gives double stars
- Mini-games for stars: Ice Cream Catch (cart), Duck Dash (pond), Hopscotch Hop (park)
- Stars to collect around town, and rival girls who visit shops and change outfits

## Ways to earn stars
| How | Stars |
|---|---|
| Starting gift | 60 |
| Stars around town | 2 each |
| Fashion show | 40 / 25 / 15 / 10 by place (double for the season's show) |
| Ice Cream Catch | 1 per scoop |
| Duck Dash | 1 per 2 ducks |
| Hopscotch Hop | 2 per round |

`fonts/` holds the Fredoka font (SIL Open Font Licence) so the game also looks right offline.

## Android and Fire tablet app
Every push to `main` builds an Android app with GitHub Actions (Capacitor wraps the game). The Back button returns to town.

Direct download of the newest version:
https://github.com/saltyscruffy/Poppys_Town/releases/latest/download/PoppysTown.apk

Each build is signed with the same key (`android/app/poppystown.keystore`), so a new version installs over the old one and keeps saved progress.

To build locally: `npm ci`, `npm run sync`, then open `android/` in Android Studio.
