# Portfolio direction

Use the approved illustrated cover in src/assets/cover-art.png as the reference.
Set live Fraunces headlines and DM Sans text on warm paper, with vermilion
accents and cobalt handwritten notes. The kite, briefcase and molecule
lead into three chapters, told oldest first. Keep the interactive drum in the footer.

Text is left aligned, never justified. On the Work page each project pairs a flat
cobalt or vermilion diagram with a short story and a list of facts. The résumé page
is real text so it reads well on a phone, and the PDF stays on one page.

## Earlier concept and background

This is the brief the site is built from. Change the brief first, then the site.

## Role and freedom

You are designing the personal site of Bhargav Krishna, who leads product and research at a quantum computing company. You have complete visual freedom and no obligation to look like a portfolio. The result must be futuristic because of what it does, not because it wears neon, glass or glowing grids. It must be artistic because it has one idea and follows it through.

## Who it is for, and its one job

Recruiters, founders and research collaborators, usually arriving from LinkedIn with a minute to spare. They should remember one image, understand the current role, and reach the PDF or an email address without hunting.

## The idea

Three things in this resume look unrelated: quantum simulation, Indian classical music, and the Sankranti festivals Bhargav ran for 1,200 people. They share an image.

- Scatter powder on a vibrating plate and it collects where the surface stays still. Ernst Chladni drew these figures in 1787.
- The shapes a round drum can make are Bessel functions. The same functions describe a quantum particle held in a circular well.
- At Sankranti, people draw symmetrical figures on the ground in rice powder: muggulu in Telugu, kolam in Tamil.

So the site is a drumhead covered in rice powder. Each part of the resume is a different vibration. Move to a new part, the drum is struck, and thousands of grains find the new figure.

## References, and what to take from each

| Reference                              | Take                                                             | Leave                                  |
| -------------------------------------- | ---------------------------------------------------------------- | -------------------------------------- |
| Chladni's sound figures                | Grains revealing an invisible field                              | Antique-engraving styling              |
| C. V. Raman's study of Indian drums    | The loaded drumhead's whole-number overtones, used for the sound | Diagrams and formulas on the page      |
| Muggulu and kolam                      | White powder, closed loops, radial symmetry                      | Clip-art motifs and borders            |
| Red-oxide floors of South Indian homes | The entire colour world                                          | Terracotta-and-cream "earthy" branding |
| Ryoji Ikeda's data installations       | Precision, scale, one system doing everything                    | Black-and-white severity, strobing     |
| Title cards in world cinema            | A name set huge, then silence around it                          | Film grain, letterbox bars             |

## Colour

- Oxide `#7e2319`: the floor, and the whole page
- Pit `#4a120e`: the drumhead
- Rice `#fdf1e7`: powder and text
- Dust `#efcbbb`: secondary text
- Turmeric `#f6bd4b`: dates, links, focus. Nothing decorative

One committed palette, with no light and dark variants. Every text pairing must pass WCAG AA.

## Type

Anek Latin only, from Ek Type in Mumbai. It has a width axis, so hierarchy comes from stretching the letters: very wide and heavy for the name, slightly wide for roles, normal for reading. Sentence case throughout. No monospace, no all-caps labels, no justified text.

## Layout

```text
+-------------------------------+--------------------------+
| Bhargav                       |        .-""""""-.        |
| Krishna                       |      .'  powder   '.     |
| (photo) role, PDF, contact    |     |   on a drum   |    |
|                               |      '.           .'     |
| Experience                    |        '-......-'        |
| role / dates / bullets        |   Strike the drum        |
| ... scrolls ...               |   (stays in place)       |
+-------------------------------+--------------------------+
```

Everything is left aligned. Text scrolls and the drum stays. On a phone the drum sits under the name and scrolls away, so it never competes with reading.

## Behaviour

- Figures are computed from the physics, never drawn or stored as images.
- The career runs from calm to complex: education has the simplest figure and the current role the most intricate one.
- Pointer movement pushes powder aside. It finds its way back.
- "Strike the drum" plays a synthesised drum note and moves to the next figure. Sound only ever follows that press.
- The animation stops completely once the powder has settled.
- With reduced motion requested, show the settled figure at once.

## Limits

- The resume wording in `src/data/resume.ts` does not change. No invented claims.
- All text is real HTML and works without JavaScript.
- No animation library, no WebGL, no fade-in on scroll, no cards, no custom cursor.
- Printing gives black text on white, without the drum.

## Finished when

Someone can describe the site in one sentence the next day, and still found the PDF in under five seconds.
