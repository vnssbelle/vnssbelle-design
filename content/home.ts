// Work tiles and the toolkit. Edit the text between the quotes.

export interface WorkTile {
  size: 'large' | 'tall' | 'wide' | 'small'
  title?: string
  note: string
  /** The page it opens. Tiles without one can't be pressed. */
  to?: string
}

// Tiles fill the grid in this order.
export const workTiles: readonly WorkTile[] = [
  { size: 'large', note: 'Placeholder: data explorer demo' },
  {
    size: 'tall',
    title: 'Design system',
    note: 'The tokens and themes behind this site. In progress.',
    to: '/system',
  },
  {
    size: 'wide',
    title: 'Sample case study',
    note: 'Placeholder content.',
    to: '/work/sample-study',
  },
  { size: 'tall', note: 'Placeholder' },
  { size: 'small', note: 'Placeholder' },
  { size: 'small', note: 'Placeholder' },
]

// Toolkit cards, in order. `learning: true` gives a card a dashed border.
export const toolkit: readonly ToolkitGroup[] = [
  {
    title: 'Dev',
    tools: ['React', 'TypeScript', 'JavaScript', 'HTML5/CSS3', 'Tailwind CSS', 'Git'],
  },
  {
    title: 'Design',
    tools: ['Figma', 'Adobe Creative Suite', 'Photoshop', 'Illustrator', 'InDesign', 'After Effects'],
  },
  { title: 'Product', tools: ['Jira', 'Notion', 'Slack/Teams', 'Storybook', 'Chromatic'] },
  { title: 'Research', tools: ['Interviews', 'Forms', 'Workshops'] },
  {
    title: 'Working knowledge',
    note: 'I can find my way around these, and I’m still learning.',
    tools: ['AI pair programming', 'Cypress', 'Rive', 'ElevenLabs'],
    learning: true,
  },
]

export interface ToolkitGroup {
  title: string
  note?: string
  tools: readonly string[]
  learning?: boolean
}
