# Maatu (ಮಾತು, “speech”)

A spoken-first language course. It works on phones and can be installed on an iPhone like an app.

| Course | Spoken course | Reading course |
|---|---|---|
| **Kannada** (ಕನ್ನಡ) | 18 units · 423 exercises · 8 drills | script shown alongside |
| **Tamil** (தமிழ்) | 13 units · 294 exercises · 8 drills | 7 stages: letters → words → real signs |

Each course teaches the colloquial language first, with the written standard shown as “formal”.

## Tamil reading course

The reading course sits alongside the spoken course and works for any language that defines one; Tamil has one.

- **Seven stages:** vowels and first consonants (அ ஆ ப ம), the i/u signs, then e/ai, o and the two n's, the distinctively Tamil sounds (ழ ள ற), borrowed letters (ஜ ஷ ஸ ஹ ஃ), and finally **real written Tamil** (signs, notices, written verb forms) with the spoken equivalent shown after each answer.
- **Practice words use only letters you've learned.** The test suite enforces this.
- **Exercises:** recognise a letter (glyph → sound, sound → glyph), read a word in script only (meaning, or type how it sounds), and spell a word from letter tiles.
- **Letters join the Review deck.** Once you've learned a word's letters, Review sometimes shows it in script only.
- **"Script first"** (per language, in Settings or on the Reading page) shows native script instead of romanization in every lesson, with romanization on tap.

## What's in the Kannada course

| | |
|---|---|
| **18 units, 36 lessons** | Sounds → greetings → this/that → being & having → numbers → present-future → negation → cases (places, objects) → dative subjects → past → past negatives → continuous/perfect → requests → modals → clause linking → relative clauses → real-life conversations |
| **423 hand-written exercises** | multiple choice, typing, Duolingo-style word tiles, listening, speaking, matching pairs, fill-in-the-blank, *transform* (change tense, person or polarity), role-play dialogues |
| **18 model dialogues** | read with audio, or play your part in them |
| **350 vocabulary items** | become spaced-repetition (SM-2) review cards when you finish a lesson |
| **8 drill generators** | conjugation (24 verbs × 8 persons × 8 tenses), tense shifting, negation, modals/imperatives, noun cases, pronouns, dative-subject sentences, numbers. Generated from the grammar engine, so they never run out. |
| **Reference** | verb conjugator (all tenses, plus commands, modals, participles and verbal nouns), noun cases, pronouns, numbers, script and pronunciation guide, phrasebook |

The grammar analysis follows Schiffman's *Reference Grammar of Spoken Kannada*, Sridhar's *Kannada* (Routledge), McCormack's spoken-styles course and the Karnataka government's *Kannada Kali* programme. Unit notes cite chapters. The exercises themselves are original. See the in-app **Resources** page.

## Running it

```sh
npm install
npm run dev          # http://localhost:5173
npm test             # transliteration, grammar engine, and content validation
npm run check        # type-check
npm run build        # static site in build/
```

### On an iPhone

- **Same Wi-Fi, for development:** run `npm run dev:phone`, then open the printed `http://<your-mac>.local:5173` address in Safari.
- **To install it:** run `npm run build` and host `build/` on any static host (GitHub Pages, Netlify, Cloudflare Pages). Hash routing means no server rewrites are needed. In Safari, choose Share → **Add to Home Screen**. It then opens full-screen and works offline through the service worker.

Audio and speech recognition use the browser's Web Speech API:

- **Text-to-speech:** iPhones usually have no Kannada voice, so the app falls back to an approximate Hindi voice. It does this by converting Kannada script to Devanagari, which shares the same Unicode layout. If no voice is available at all, listening exercises show the text instead.
- **Speech recognition:** used for speaking exercises where the browser supports it. Otherwise speaking exercises become shadowing plus self-rating. "Can't talk now" skips them.
- **Recorded audio:** any phrase can point at a file in `static/` through its `audio` field, which is used in preference to TTS.

## Architecture

```
src/lib/core/            language-agnostic engine
  types.ts               the LanguagePack contract (start here)
  answer.ts              grading: typed answers, English answers, speech transcripts
  srs.ts                 spaced repetition (pure functions)
  session.ts             builds lesson / review / drill sessions
  speech.ts, voice.*.ts  TTS + recognition with fallbacks
  progress.svelte.ts     per-language progress in localStorage
  reading.ts             reading-course engine: readable-word filtering, reading sessions
  authoring.ts           helpers for writing content (p, say, build, dialogue, …)
  validate.ts            static checks over any language pack
src/lib/components/      generic UI: one component per exercise kind, the session runner, phrase display
src/lib/languages/
  index.ts               registry of language packs
  kn/                    Kannada
    script.ts            romanization ⇄ Kannada script, answer normalisation, alphabet
    grammar/verbs.ts     conjugation engine (spoken + written)
    grammar/nouns.ts     case endings, pronouns, numbers
    drills.ts            drill generators built on the engines
    paradigms.ts         reference tables built on the engines
    units/*.ts           the curriculum (data, written with helpers from units/helpers.ts)
    resources.ts         textbooks and the phrasebook
  ta/                    Tamil — same layout, plus reading.ts (the reading course)
src/routes/[lang]/...    pages, all driven by the active pack
```

Content is authored in **romanization only**. Script, audio and answer checking are all derived from it, so each phrase is written once:

```ts
say(p('naanu naaLe bartiini', 'I will come tomorrow', { formal: 'naanu naaLe barutteene' }))
```

### Adding a language

1. Create `src/lib/languages/<code>/index.ts` exporting a `LanguagePack` (see `core/types.ts`):
   - `script`: romanization ⇄ native script, answer keys and display styles. For a Latin-script language this can be almost an identity function.
   - `units`: notes plus lessons of exercises (`kn/units/helpers.ts` is reusable).
   - `drills` and `paradigms`: optional generators and reference tables, usually backed by a small grammar engine like `kn/grammar/`.
   - `speechLang` (BCP-47) and optionally `speechFallback`.
   - `reading` (optional): stages of letters plus practice words, which switches on the Reading course.
2. Add the pack to `src/lib/languages/index.ts`.
3. Run `npm test`. `languages.test.ts` validates every registered pack: well-formed exercises, answers present among options, romanization the script can map, resolvable cross-references, and generated drills that don't throw.

Nothing outside `src/lib/languages/<code>/` is language-specific.
