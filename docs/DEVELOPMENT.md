# How this portfolio is built

Live at [karlle.vercel.app](https://karlle.vercel.app). Next.js 16, React 19, Tailwind 4 and Motion.

```bash
bun install
bun dev
```

`bun run typecheck` and `bun run lint` check the code.

## The look

The same style as [Krale Labs](https://kralelabs.com), in purple instead of silver. The purple is `#8b5cf6`, and every color is a token in `src/app/globals.css`. Keyframes are in `src/app/motion.css`. Everything stays still for people who turn motion off.

## Where things live

```
src/
  app/                  pages, each renders one section
  components/ui/        badge, heading, panel, button link and other small parts
  features/
    layout/             the bottom menu and the footer
    home/               the order of the sections on the home page
    hero/               the tiles at the top of the home page
    about/              the timeline of jobs and schools
    skills/ testimonials/ contact/
    projects/
      showcase/         the gallery of all projects on the home page
      details/          the page every project gets
      astral/           the full breakdown of Astral
      shared/           project data, logos and breakdown parts
  hooks/ lib/ providers/ stores/
```

Name, place, email and links are in `src/lib/site.ts`.

Inside a feature: `components/`, `constants/`, `hooks/ui/`, `types/`, `utils/` and an `index.ts`. Other features import only from that `index.ts`.

## Add a project

A Krale Labs product goes in `src/features/projects/showcase/constants/works.ts`, with its screen and icon in `images/` beside it. For anything else:

1. Add it to `src/features/projects/shared/constants/projects.ts`. It gets a place in the gallery and its own page.
2. Add its logo in `src/features/projects/shared/components/logos/`.

For a full breakdown like Astral:

1. Copy `src/features/projects/astral` and change the text in `constants/`.
2. Add a page in `src/app/(home)/project/<name>/page.tsx`.
