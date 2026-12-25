<div align="center">

# ZER

**A clothing store where the pieces are alive: they hang on a golden rail, sway, and wake up under your cursor.**

[**Open the store**](https://zer-shop.vercel.app/en/) · [Русская версия](https://zer-shop.vercel.app)

[Русский](README.md) · English

![The rail: a tie unrolls, a briefcase opens, a belt drops, a bow tie flies](docs/rail.webp)

</div>

*Zer* is an old word for gold. There is no grid of cards here: the whole store is one scene, and every piece behaves the way it would in your hands.

## Every piece moves in its own way

| | |
|:---:|:---:|
| ![A tie unrolls](docs/galstuk.webp) | ![A belt unwinds](docs/remen.webp) |
| **The tie** unrolls to its full length with a wave running through the cloth | **The belt** drops by its buckle while the tail rolls down |
| ![A bow tie flies](docs/babochka.webp) | ![A bag turns](docs/sumka.webp) |
| **The bow tie** flaps its wings and flies around its card | **The bag** turns to face you, the briefcase opens |

## Two fitting rooms

![Men's and women's fitting rooms](docs/fitting.webp)

- **Men's:** blazers and trenches, ties and bow ties. **Women's:** dresses too, with jewellery instead of ties.
- The tie tucks under the lapels, the necklace sits in the neckline.
- Pull a piece aside and the next one slides in. “Suggest” offers ready-made combinations.
- Save a look, share it as a link or take it whole: a piece with two accessories is 10% off.
- Each room remembers its last look.

## What else is inside

- **34 pieces** and a filter: the rest lifts away, the ones you want gather and grow.
- **The runway:** six looks on a circle you turn by hand.
- **A bag** with discounts and a ready WhatsApp order message.
- **Two languages**, Russian and English.
- **Keyboard support and a calm mode** for people who turn animations off.

| Rail | Men's | Women's |
|:---:|:---:|:---:|
| ![The rail on a phone](docs/phone-rail.jpg) | ![Men's fitting room on a phone](docs/phone-men.jpg) | ![Women's fitting room on a phone](docs/phone-women.jpg) |

## How it works

No frameworks and no animation libraries: HTML, CSS, Canvas and plain JavaScript.

| Part | How it works | File |
|---|---|---|
| Rail | Scroll inertia, a pendulum for every piece, neighbours make room | `src/rail.js` |
| Tie | The photo is drawn in thin strips; a wave shifts and shades each one | `src/roll.js` |
| Belt | The buckle falls and bounces, the rolled tail shrinks as it unwinds | `src/roll.js` |
| Bow tie | Two halves of one photo fold like wings | `src/roll.js` |
| Fitting room | Ties and necklaces are clipped to the neckline of each garment | `src/fitting.js` |
| Runway | Six looks on a rotating circle | `src/podium.js` |
| Catalogue | Pieces, prices, combinations, what hangs in which room | `src/catalog.mjs` |

## Run it

```bash
npm install
npm start        # http://localhost:5183
```

Requires Node.js 20 or newer. With the site running, `node tools/check.mjs` walks through the store like a shopper: 115 checks in about a minute (needs Microsoft Edge).

## Image credits

**Accessories:** [Amazon Berkeley Objects](https://amazon-berkeley-objects.s3.amazonaws.com/index.html), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Data and images: Amazon.com. Archive: Matthieu Guillaumin, Thomas Dideriksen, Kenan Deng, Himanshu Arora (Amazon.com), Jasmine Collins, Jitendra Malik (UC Berkeley). We removed backgrounds, resized the photos, painted over a label on the briefcase and extended the ties and belts to full length. Full list: [`photos/sources.json`](photos/sources.json).

**Clothes and people on the runway:** placeholder images loaded from third-party servers; the rights to them are not confirmed. They must be replaced before a real launch.

This is a concept: the store sells nothing, and the brands in the image list are not affiliated with it.

---

<div align="center">

Made by [Ilim Alisherov](https://github.com/adawo-kai), Bishkek

</div>
