// Pictures for the Journey page, ten characters by ten. Redraw them by typing:
//   ■ brown square   □ butter square   ○ butter circle   ◇ lilac circle   · empty

export const patterns = {
  code: `
··········
······○···
··■··○·■··
·■···○··■·
■···○····■
·■··○···■·
··■·○··■··
···○······
··········
··········`,
  browser: `
··········
○○◇■■■■■■■
■········■
■·□□□□□□·■
■········■
■·■■■·□□·■
■·■■■·□□·■
■········■
■■■■■■■■■■
··········`,
  person: `
···○○○○···
··○○○○○○··
··○○○○○○··
··○○○○○○··
···○○○○···
··········
··■■■■■■··
·■■■■■◇■■·
·■■■■■■■■·
·■■■■■■■■·`,
  blocks: `
■■■■·□□□□□
■■■■·□□□□□
■■■■·□□□□□
■■■■······
■■■■·■■·○○
·····■■·○○
□□□□······
□□□□·■■■■■
□□□□·■■■■■
◇◇◇◇·■■■■■`,
}

export type Picture = keyof typeof patterns

const shapes: Record<string, string> = {
  '■': 'square',
  '□': 'butter-square',
  '○': 'butter-circle',
  '◇': 'lilac-circle',
}

/** One shape per cell, row by row. */
export const cellsOf = (picture: Picture) =>
  Array.from(patterns[picture].replace(/\s/g, ''), (character) => shapes[character] ?? 'empty')
