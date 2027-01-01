# Credits

AFK Warden (by NightraTV)


## AFK Warden

`scripts.bundle.js` is a modified copy of the RuneApps AFK Warden browser
bundle:

https://runeapps.org/apps/alt1/afkscape/appconfig.json

The original app, interface code, embedded reader assets, and default alert
behavior are credited to Skillbert and RuneApps. The generated notices
referenced by that bundle are preserved in the list at the end of this file.

The distributed AFK Warden app does not include a general software licence.
This repository therefore does not apply a new licence to the AFK
Warden-derived bundle.

`style.css` is based on the AFK Warden stylesheet. Its image references point
to the corresponding RuneApps-hosted interface assets.

## SusAlert

The chatbox-loading and selected-chat outline behavior was informed by
Raphire/SusAlert:

https://github.com/Raphire/SusAlert

SusAlert is released under the MIT License:

Copyright (c) 2019 Jeffrey Drost

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Alt1 libraries

The app includes local copies of version 0.1.3 of the `alt1` package published by Skillbert,
including the `alt1/base`, `alt1/ocr`, and `alt1/chatbox` browser builds:

https://github.com/skillbert/alt1

The published npm package does not declare a licence in its package metadata.
It is used here for interoperability with Alt1 Toolkit.

`vendor/chatbox.js` is a modified copy of the pinned `alt1@0.1.3` chatbox
browser build. It adds game-message colours and a bounded font-detection
fallback. `tools/vendor-chatbox.cjs` records the source URL and SHA-256 and
reproduces those changes. Base and OCR are local copies of the same version.
The local reader also fixes chat-label precedence, corner pairing, and capture
boundaries between adjacent windows.

## RuneApps hosted resources

AFK Warden (by NightraTV) loads AFK Warden stylesheets, alarm sounds, popup
styles, and the optional speech endpoint from `runeapps.org` at runtime. Those
files are not redistributed in this repository.

RuneScape and its visual assets are trademarks or copyrighted works of Jagex
Ltd. This project is an unofficial fan utility and is not endorsed by Jagex,
RuneApps, or the SusAlert maintainers.

## Text recognition

vendor/ocr contains Tesseract.js, tesseract.js-core and the English Tesseract data (Apache License 2.0, https://www.apache.org/licenses/LICENSE-2.0).

## Bundled module notices

```
/*! . */

/*! ../fonts/aa_8px.fontmeta.json */

/*! ../fonts/aa_8px_mono.fontmeta.json */

/*! ../fonts/aa_8px_mono_allcaps.fontmeta.json */

/*! ../fonts/chatbox/10pt.fontmeta.json */

/*! ../fonts/chatbox/12pt.fontmeta.json */

/*! ../fonts/chatbox/14pt.fontmeta.json */

/*! ../fonts/chatbox/16pt.fontmeta.json */

/*! ../fonts/chatbox/18pt.fontmeta.json */

/*! ../fonts/chatbox/20pt.fontmeta.json */

/*! ../fonts/chatbox/22pt.fontmeta.json */

/*! ../fonts/pixel_8px_digits.fontmeta.json */

/*! ./actionbar */

/*! ./actionbarimgs/dren.data.png */

/*! ./actionbarimgs/drenretal.data.png */

/*! ./actionbarimgs/lifepoints.data.png */

/*! ./actionbarimgs/lifepointspoison.data.png */

/*! ./actionbarimgs/prayer.data.png */

/*! ./actionbarimgs/prayeron.data.png */

/*! ./actionbarimgs/sumpoints.data.png */

/*! ./alt1api */

/*! ./declarations */

/*! ./imagedata-extensions */

/*! ./imagedetect */

/*! ./imgref */

/*! ./imgs/12pt.fontmeta.json */

/*! ./imgs/actionbarnumbers.data.png */

/*! ./imgs/badges/broadcast_bronze.data.png */

/*! ./imgs/badges/broadcast_death.data.png */

/*! ./imgs/badges/broadcast_gold.data.png */

/*! ./imgs/badges/broadcast_silver.data.png */

/*! ./imgs/badges/gim.data.png */

/*! ./imgs/badges/hcim.data.png */

/*! ./imgs/badges/ironman.data.png */

/*! ./imgs/badges/league_addy.data.png */

/*! ./imgs/badges/league_dragon.data.png */

/*! ./imgs/badges/league_mith.data.png */

/*! ./imgs/badges/league_rune.data.png */

/*! ./imgs/badges/league_steel.data.png */

/*! ./imgs/badges/link.data.png */

/*! ./imgs/badges/pmod.data.png */

/*! ./imgs/badges/pmodvip.data.png */

/*! ./imgs/badges/rgim.data.png */

/*! ./imgs/badges/vip.data.png */

/*! ./imgs/boxtl.data.png */

/*! ./imgs/boxtl_leg.data.png */

/*! ./imgs/boxtr.data.png */

/*! ./imgs/boxtr_leg.data.png */

/*! ./imgs/buffborder.data.png */

/*! ./imgs/chatLegacyBorder.data.png */

/*! ./imgs/chatbubble.data.png */

/*! ./imgs/chatimg.data.png */

/*! ./imgs/chatimg_leg.data.png */

/*! ./imgs/chatimgactive.data.png */

/*! ./imgs/chatimgactive_leg.data.png */

/*! ./imgs/chatimghover.data.png */

/*! ./imgs/chatimghover_leg.data.png */

/*! ./imgs/clanchat.data.png */

/*! ./imgs/continueimg.data.png */

/*! ./imgs/continueimg_leg.data.png */

/*! ./imgs/continueimgdown.data.png */

/*! ./imgs/continueimgdown_leg.data.png */

/*! ./imgs/debuffborder.data.png */

/*! ./imgs/detectimg.data.png */

/*! ./imgs/entertochat.data.png */

/*! ./imgs/filterbutton.data.png */

/*! ./imgs/friendschat.data.png */

/*! ./imgs/gameall.data.png */

/*! ./imgs/gamefilter.data.png */

/*! ./imgs/gameoff.data.png */

/*! ./imgs/groupchat.data.png */

/*! ./imgs/guestclan.data.png */

/*! ./imgs/legacyreport.data.png */

/*! ./imgs/lootbutton.data.png */

/*! ./imgs/minusbutton.data.png */

/*! ./imgs/plusbutton.data.png */

/*! ./imgs/privateRecent.data.png */

/*! ./imgs/privatechat.data.png */

/*! ./imgs/publicchat.data.png */

/*! ./imgs/reportbutton.data.png */

/*! ./imgs/reset.data.png */

/*! ./imgs/scrolltop.data.png */

/*! ./imgs/settingscog.data.png */

/*! ./imgs/skills.data.png */

/*! ./imgs/smallbarnumber.data.png */

/*! ./index */

/*! ./nodepolyfill */

/*! ./pasteinput */

/*! ./rect */

/*! ./wrapper */

/*! alt1/base */

/*! alt1/fonts/chatbox/12pt.fontmeta.json */

/*! alt1/ocr */

/*! canvas */

/*! electron/common */

/*! sharp */

```
