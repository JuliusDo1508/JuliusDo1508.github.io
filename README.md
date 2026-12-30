# Julius Do · Mechanical Engineering

[Portfolio](https://juliusdo1508.github.io/) · [Project index](https://juliusdo1508.github.io/?view=index#work) · [Selected work PDF](https://juliusdo1508.github.io/Julius-Do-Selected-Work.pdf) · [Résumé](https://juliusdo1508.github.io/Julius-Do-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/tuanphuoc1508/)

[![Julius Do and an illustrated swerve suspension assembly](public/social.jpg)](https://juliusdo1508.github.io/)

I study mechanical engineering at Georgia Tech. This is a collection of builds, CAD models, and experiments from my time at the University of Oklahoma and my own workbench.

## Start with the hardware

| Project | What to look for |
| --- | --- |
| [Four-bar suspension](https://juliusdo1508.github.io/work/igvc-suspension/) | Why the prototype carried a load in the shop and lost contact in motion. |
| [Squidward](https://juliusdo1508.github.io/work/squidward/) | An antweight robot at the Texas Cup, with an exploded view of a later revision. |
| [Formula seat](https://juliusdo1508.github.io/work/srt-seat/) | How much of the seat mass came from the driver insert. |
| [IGVC 2027](https://juliusdo1508.github.io/work/igvc-2027/) | A component map drawn from the R05A assembly. |
| [Hopper](https://juliusdo1508.github.io/work/hopper/) | The board layers, mechanical enclosure, and a USB cable clearance problem. |

My [playground](https://juliusdo1508.github.io/#playground) includes [HYŌKAI](https://github.com/JuliusDo1508/hyokai), [The Machines That Moved Us](https://github.com/JuliusDo1508/machines), and the SquidBit opening.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Astro builds a static site. Project content lives in [projects.ts](src/data/projects.ts). The home animation uses rendered frames from a jointed suspension illustration. Project viewers load Three.js and compressed display meshes only when opened. There is a still-image fallback on devices without WebGL2.

## Verify and publish

```sh
npm run check
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

With preview running and Chrome installed, run `node tests/browser.mjs` in a second terminal. The suite exercises project filters, assembly controls, keyboard navigation, videos, the board artwork, the model fallback, and the résumé. Set `SITE` to test a deployed build. The Pages workflow checks and publishes the contents of `dist/` on pushes to main.

## Credits

Project pages identify team contributions, design references, and reconstructions. The heat-transfer example is a separate numerical demonstration written for this site. The CAD previews are simplified illustrations. Project photos, models, videos, and third-party material retain their respective ownership. See [third-party notices](public/notices.txt) for software and font licenses.
