import type { Picture } from '../app/components/JourneyGraphic/patterns'

// The Journey page. Edit the text between the quotes.

export interface Chapter {
  years: string
  title: string
  role: string
  text: string
  /** Drawn in app/components/JourneyGraphic/patterns.ts. */
  picture: Picture
}

export const chapters: readonly Chapter[] = [
  {
    years: '2015 – 2017',
    title: 'Learning the fundamentals',
    role: 'Digital Media Design, Red River College',
    text: 'I studied digital media design and majored in web development.',
    picture: 'code',
  },
  {
    years: '2017 – 2019',
    title: 'Learning how the web holds together',
    role: 'Junior Web Developer, Bounce Design',
    text: 'I built custom WordPress themes from scratch in HTML, CSS and JavaScript, and maintained client sites after launch.',
    picture: 'browser',
  },
  {
    years: 'From 2020',
    title: 'Seeing the people',
    role: 'UX/UI Designer, Neovation Learning Solutions',
    text: 'I designed learning software for thousands of users. I also volunteered with CanU Canada, redesigning the website of a Winnipeg non-profit that mentors youth in grades 5–12.',
    picture: 'person',
  },
  {
    years: 'Until August 2026',
    title: 'Building systems',
    role: 'Design engineering, Neovation Learning Solutions',
    text: 'For two new products, JoySuite and JoySuite AI, I worked from Tailwind design tokens through to reusable React and TypeScript components, documented in Storybook. I also shipped accessible theming in SmarterU and helped keep data-heavy screens fast.',
    picture: 'blocks',
  },
]

export const today = 'Today, I bring it together.'

export interface Stat {
  value: string
  label: string
}

export const stats: readonly Stat[] = [
  { value: '8+', label: 'years of HTML, CSS and JavaScript' },
  { value: '6+', label: 'years of React and TypeScript' },
  { value: '2', label: 'apps’ design systems set from scratch' },
  { value: 'AA', label: 'WCAG level met by the theming I shipped' },
]
