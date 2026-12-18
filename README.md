# Alan Liu · Engineering Portfolio

[![Portfolio build](https://github.com/a1aN0046/portfolio/actions/workflows/build.yml/badge.svg)](https://github.com/a1aN0046/portfolio/actions/workflows/build.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[Visit alanliu.cc](https://www.alanliu.cc/)** · [Projects](https://www.alanliu.cc/#projects) · [Research](https://www.alanliu.cc/#research) · [Work experience](https://www.alanliu.cc/#experience) · [Education](https://www.alanliu.cc/#education)

I'm Alan, an electrical engineering student at UCLA. I built this site to show what happens between a schematic and a working device. You can follow a gesture through an STM32 classifier, see a wearable sensor board under the microscope, or look inside a test fixture I helped calibrate.

[![Portfolio homepage with an annotated development board showing the MCU, GPIO and USB-C connector](docs/screenshots/home.webp)](https://www.alanliu.cc/)

## A project you can explore

**[Elemental Quest · The Six Trials](https://github.com/a1aN0046/elemental-quest)** is a motion-controlled game I built for UCLA ENGR 1IT. Players draw spells in the air with an STM32 board. Five movement segments become ten velocity features, and a neural network on the board decides which spell the player cast.

[![The Elemental Quest project card in dark mode with an interactive slide deck, hardware photo and video link](docs/screenshots/project.webp)](https://www.alanliu.cc/#projects)

[Browse all 18 slides](https://www.alanliu.cc/#projects) · [Watch the hardware demo](https://www.youtube.com/watch?v=RIIP1IR5i_g) · [Run the C version](https://github.com/a1aN0046/elemental-quest#play-a-round-without-a-board)

I wanted someone watching the demo to be able to jump straight to the gesture diagrams on slide 5. The [slide viewer](components/project-deck.tsx) supports dragging, a position slider, arrow keys, Home and End. Opening the larger view keeps the same slide selected. Only the current slide and its two neighbors are mounted in each viewer.

## From the lab to the factory floor

| [Home](https://www.alanliu.cc/) | [UCLA research](https://www.alanliu.cc/#research) | [Field work](https://www.alanliu.cc/experience/meta) |
| :---: | :---: | :---: |
| ![Mobile homepage in dark mode](docs/screenshots/mobile-home.webp) | ![UCLA research in English with photos of the sensor board and test bench](docs/screenshots/mobile-lab-en.webp) | ![Mobile overview of a client assignment with photos of the test equipment](docs/screenshots/mobile-work.webp) |

At UCLA's Interconnected & Integrated Bioelectronics Lab, I work on electronics for wearable sensing. The research gallery pairs a close-up of the assembled board with wider views of the bench, microscope and debugging equipment.

My seasonal engineering technician work was through **Domorn LLC**, an engineering services vendor. Each client page explains my assignment and shows the equipment involved.

[OpenAI](https://www.alanliu.cc/experience/openai) · [Apple](https://www.alanliu.cc/experience/apple) · [Meta](https://www.alanliu.cc/experience/meta) · [FranklinWH](https://www.alanliu.cc/experience/franklinwh) · [JUUL Labs](https://www.alanliu.cc/experience/juul-labs)

## How the site works

I used **Next.js 14**, **React**, and **TypeScript**. The homepage and five client pages are generated at build time. The optional visit counter runs on the server. Vercel publishes the production site at [www.alanliu.cc](https://www.alanliu.cc/).

| Design decision | Implementation |
| --- | --- |
| Keep project details easy to share | [Dynamic routes](app/experience/%5Bslug%5D/page.tsx) generate a URL and page metadata for each [client assignment](data/experiences.ts). |
| Reuse the same viewer across different hardware | [PhotoGallery](components/photo-gallery.tsx) handles captions, touch gestures, keyboard navigation and full-size images in a native dialog. |
| Keep language and theme preferences across visits | The [language provider](components/language-provider.tsx) and [theme switcher](components/theme-switcher.tsx) save preferences locally. English, Chinese, Spanish and Japanese are supported. The original presentation stays in English. |
| Make motion optional | [Responsive styles](app/globals.css) adapt the layout to smaller screens and respect the browser's reduced-motion preference. |

## Run locally

Use Node.js 22 and pnpm 10 to match the [build workflow](.github/workflows/build.yml).

```sh
git clone https://github.com/a1aN0046/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To preview a production build, run `pnpm build` followed by `pnpm start`.

<details>
<summary><strong>Visit counter setup and résumé updates</strong></summary>

The site runs without credentials. To enable the counter, create an Upstash Redis database, copy [.env.example](.env.example) to `.env.local`, and fill in `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. For production, set the same variables in Vercel and redeploy.

The [counter](components/visit-counter.tsx) uses session storage to avoid incrementing again on a normal reload. The [API route](app/api/visits/route.ts) keeps the token on the server. If Redis is unavailable, the site hides the count.

The résumé button opens [the PDF](https://www.alanliu.cc/resume.pdf) in a new tab. To update it, replace `public/resume.pdf` with a copy suitable for public distribution and commit the change.

</details>

## License

The source code is available under the [MIT License](LICENSE). Please replace personal photos, project slides, logos and contact details with your own if you adapt the site.
