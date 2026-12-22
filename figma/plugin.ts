/// <reference types="@figma/plugin-typings" />
// Builds variables, styles, components and a documentation board from the code
// tokens. Safe to rerun: it updates what it made and leaves everything else.

declare const DATA: {
  primitives: { name: string; hex: string; css: string }[]
  roles: { name: string; description: string; aliases: string[] }[]
  numbers: { group: string; name: string; px: number; css: string }[]
  sizes: { name: string; phone: number; desktop: number }[]
  shadows: { look: string; layers: { y: number; blur: number; color: RGBA }[] }[]
  pairs: { foreground: string; background: string; kind: string; ratios: string[] }[]
  motion: { name: string; value: string }[]
}

const LOOKS = ['Light', 'Dark', 'Light high contrast', 'Dark high contrast']
const KEY = 'vnssbelle'
const WIDTH = 1200
const PAD = 64

// ---------- Variables ----------

let allVariables: Variable[] = []
let allCollections: VariableCollection[] = []

function collectionNamed(name: string): VariableCollection {
  const found = allCollections.find((c) => c.name === name)
  if (found) return found
  const made = figma.variables.createVariableCollection(name)
  allCollections.push(made)
  return made
}

function variableIn(
  collection: VariableCollection,
  name: string,
  type: VariableResolvedDataType,
): Variable {
  const found = allVariables.find(
    (v) => v.variableCollectionId === collection.id && v.name === name,
  )
  if (found) return found
  const made = figma.variables.createVariable(name, collection, type)
  allVariables.push(made)
  return made
}

const primitive = new Map<string, Variable>()
const number = new Map<string, Variable>()
/** One map per look. With modes, all four point at the same variables. */
let semantic: Map<string, Variable>[] = []
let semanticModes: { collection: VariableCollection; modeIds: string[] } | null = null

function buildPrimitives() {
  const collection = collectionNamed('Primitives')
  for (const { name, hex, css } of DATA.primitives) {
    const variable = variableIn(collection, name, 'COLOR')
    variable.setValueForMode(collection.defaultModeId, figma.util.rgb(hex))
    variable.description = 'Raw colour. Use a Semantic variable in designs instead.'
    variable.scopes = [] // Hidden from pickers, so designs reach for roles.
    variable.setVariableCodeSyntax('WEB', `var(${css})`)
    primitive.set(name, variable)
  }
}

function buildNumbers() {
  const collection = collectionNamed('Scale')
  const scopes: Record<string, VariableScope[]> = {
    space: ['GAP'],
    radius: ['CORNER_RADIUS'],
    'border-width': ['STROKE_FLOAT'],
    size: ['WIDTH_HEIGHT'],
  }
  for (const { group, name, px, css } of DATA.numbers) {
    const variable = variableIn(collection, name, 'FLOAT')
    variable.setValueForMode(collection.defaultModeId, px)
    variable.scopes = scopes[group]
    variable.setVariableCodeSyntax('WEB', `var(${css})`)
    number.set(name, variable)
  }
}

/** Four modes in one collection, or null if this Figma plan does not allow it. */
function fourModes(): { collection: VariableCollection; modeIds: string[] } | null {
  const existed = allCollections.some((c) => c.name === 'Semantic')
  const collection = collectionNamed('Semantic')
  try {
    if (!existed) collection.renameMode(collection.defaultModeId, LOOKS[0])
    const modeIds = LOOKS.map((look) => {
      const mode = collection.modes.find((m) => m.name === look)
      return mode ? mode.modeId : collection.addMode(look)
    })
    return { collection, modeIds }
  } catch (error) {
    if (!existed) {
      collection.remove()
      allCollections = allCollections.filter((c) => c !== collection)
    }
    console.log('Modes unavailable, using one collection per look.', error)
    return null
  }
}

function buildSemantic() {
  semanticModes = fourModes()
  semantic = LOOKS.map((look, i) => {
    const collection = semanticModes ? semanticModes.collection : collectionNamed(`Semantic · ${look}`)
    const modeId = semanticModes ? semanticModes.modeIds[i] : collection.defaultModeId
    const map = new Map<string, Variable>()
    for (const role of DATA.roles) {
      const variable = variableIn(collection, `color/${role.name}`, 'COLOR')
      const target = primitive.get(role.aliases[i])
      if (!target) throw new Error(`Missing primitive ${role.aliases[i]}`)
      variable.setValueForMode(modeId, figma.variables.createVariableAlias(target))
      variable.description = role.description
      variable.setVariableCodeSyntax('WEB', `var(--color-${role.name})`)
      map.set(role.name, variable)
    }
    return map
  })
}

// ---------- Styles ----------

const missingFonts = new Set<string>()

async function font(family: string, style: string): Promise<FontName> {
  try {
    await figma.loadFontAsync({ family, style })
    return { family, style }
  } catch {
    missingFonts.add(`${family} ${style}`)
    const fallback = { family: 'Inter', style: style === 'Regular' ? 'Regular' : 'Bold' }
    await figma.loadFontAsync(fallback)
    return fallback
  }
}

const textStyles = new Map<string, TextStyle>()

async function buildTextStyles() {
  const heading = await font('Bricolage Grotesque', 'Bold')
  const regular = await font('Figtree', 'Regular')
  const bold = await font('Figtree', 'Bold')
  const specs: [string, string, FontName, number, number, string][] = [
    ['Heading/H1', '3xl', heading, 110, -2, 'One per page. h1'],
    ['Heading/H2', '2xl', heading, 110, 0, 'Section headings. h2'],
    ['Heading/H3', 'xl', heading, 110, 0, 'Subsections. h3'],
    ['Heading/Title', 'lg', heading, 110, 0, 'Titles inside menus and cards'],
    ['Body/Regular', 'md', regular, 160, 0, 'Running text'],
    ['Body/Bold', 'md', bold, 130, 0, 'Buttons and emphasis'],
    ['Small/Regular', 'sm', regular, 160, 0, 'Captions and details'],
    ['Small/Bold', 'sm', bold, 160, 0, 'Labels'],
  ]
  const existing = await figma.getLocalTextStylesAsync()
  for (const [name, size, fontName, leading, tracking, use] of specs) {
    const token = DATA.sizes.find((s) => s.name === size)
    if (!token) throw new Error(`Missing font size ${size}`)
    let style = existing.find((s) => s.name === name)
    if (style) await figma.loadFontAsync(style.fontName)
    else style = figma.createTextStyle()
    style.name = name
    style.fontName = fontName
    style.fontSize = token.desktop
    style.lineHeight = { unit: 'PERCENT', value: leading }
    style.letterSpacing = { unit: 'PERCENT', value: tracking }
    style.description =
      token.phone === token.desktop
        ? `${use}. ${token.desktop}px at every width.`
        : `${use}. Fluid: ${token.phone}px on small screens up to ${token.desktop}px.`
    textStyles.set(name, style)
  }
}

async function buildShadows() {
  const existing = await figma.getLocalEffectStylesAsync()
  for (const { look, layers } of DATA.shadows) {
    const name = `Raised/${look === 'light' ? 'Light' : 'Dark'}`
    const style = existing.find((s) => s.name === name) || figma.createEffectStyle()
    style.name = name
    style.description = 'Menus and other floating surfaces. High contrast looks use no shadow.'
    style.effects = layers.map(({ y, blur, color }) => ({
      type: 'DROP_SHADOW' as const,
      color,
      offset: { x: 0, y },
      radius: blur,
      spread: 0,
      visible: true,
      blendMode: 'NORMAL' as const,
    }))
  }
}

// ---------- Drawing helpers ----------

const black: SolidPaint = { type: 'SOLID', color: { r: 0, g: 0, b: 0 } }

function bound(variable: Variable | undefined): SolidPaint {
  if (!variable) throw new Error('Tried to paint with a missing variable')
  return figma.variables.setBoundVariableForPaint(black, 'color', variable)
}
const paint = (role: string, look = 0) => bound(semantic[look].get(role))

type Box = FrameNode | ComponentNode

function bindNumber(node: Box, fields: VariableBindableNodeField[], name: string) {
  const variable = number.get(name)
  if (!variable) throw new Error(`Missing number ${name}`)
  for (const field of fields) node.setBoundVariable(field, variable)
}
const CORNERS: VariableBindableNodeField[] = [
  'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius',
]
const PADDING: VariableBindableNodeField[] = [
  'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight',
]

function layout<T extends Box>(node: T, direction: 'HORIZONTAL' | 'VERTICAL', gap: number): T {
  node.layoutMode = direction
  node.primaryAxisSizingMode = 'AUTO'
  node.counterAxisSizingMode = 'AUTO'
  node.itemSpacing = gap
  node.fills = []
  return node
}

function stack(name: string, direction: 'HORIZONTAL' | 'VERTICAL', gap: number): FrameNode {
  const node = layout(figma.createFrame(), direction, gap)
  node.name = name
  node.clipsContent = false
  return node
}

async function text(
  parent: Box,
  characters: string,
  style: string,
  role = 'text',
  options: { look?: number; width?: number } = {},
): Promise<TextNode> {
  const textStyle = textStyles.get(style)
  if (!textStyle) throw new Error(`Missing text style ${style}`)
  const node = figma.createText()
  parent.appendChild(node)
  node.fontName = textStyle.fontName
  node.characters = characters
  await node.setTextStyleIdAsync(textStyle.id)
  node.fills = [paint(role, options.look)]
  if (options.width) {
    // resize() fixes both dimensions, so ask for automatic height afterwards.
    node.resize(options.width, node.height)
    node.textAutoResize = 'HEIGHT'
  }
  return node
}

function swatch(parent: Box, fill: SolidPaint, width: number, height: number, look = 0): FrameNode {
  const node = figma.createFrame()
  node.name = 'Swatch'
  node.resize(width, height)
  node.fills = [fill]
  node.strokes = [paint('border-control', look)]
  node.strokeWeight = 1
  bindNumber(node, CORNERS, 'radius/sm')
  parent.appendChild(node)
  return node
}

function wearLook(node: FrameNode, look: number) {
  if (semanticModes) {
    node.setExplicitVariableModeForCollection(semanticModes.collection, semanticModes.modeIds[look])
  }
}

/** A documentation section, placed in the board. */
async function section(board: FrameNode, title: string, intro: string): Promise<FrameNode> {
  const node = stack(title, 'VERTICAL', 32)
  for (const side of PADDING) node[side as 'paddingTop'] = PAD
  node.fills = [paint('canvas')]
  node.strokes = [paint('border')]
  bindNumber(node, CORNERS, 'radius/lg')
  board.appendChild(node)
  node.counterAxisSizingMode = 'FIXED'
  node.resize(WIDTH, node.height)
  node.primaryAxisSizingMode = 'AUTO'
  wearLook(node, 0)
  await text(node, title, 'Heading/H2')
  await text(node, intro, 'Body/Regular', 'text-muted', { width: 720 })
  return node
}

async function row(parent: Box, cells: [string, number][], style = 'Small/Regular', role = 'text') {
  const node = stack(cells[0][0], 'HORIZONTAL', 24)
  node.counterAxisAlignItems = 'CENTER'
  parent.appendChild(node)
  for (const [value, width] of cells) await text(node, value, style, role, { width })
  return node
}

// ---------- Components ----------

function findMade(id: string): SceneNode | undefined {
  return figma.currentPage.children.find((node) => node.getPluginData(KEY) === id)
}

/** Components are created once. Later runs restyle them through variables. */
async function buildButton(): Promise<ComponentSetNode> {
  const existing = findMade('button')
  if (existing && existing.type === 'COMPONENT_SET') return existing
  const components: ComponentNode[] = []
  const labels: TextNode[] = []
  for (const variant of ['Primary', 'Secondary']) {
    for (const state of ['Default', 'Hover', 'Disabled']) {
      const node = layout(figma.createComponent(), 'HORIZONTAL', 8)
      node.name = `Variant=${variant}, State=${state}`
      node.primaryAxisAlignItems = 'CENTER'
      node.counterAxisAlignItems = 'CENTER'
      const hover = state === 'Hover'
      if (variant === 'Primary') node.fills = [paint(hover ? 'action-hover' : 'action')]
      else if (hover) node.fills = [paint('selected')]
      node.strokes = [paint('action-border')]
      bindNumber(node, ['strokeWeight'], 'border-width/thick')
      bindNumber(node, CORNERS, 'radius/md')
      bindNumber(node, ['paddingLeft', 'paddingRight'], 'space/6')
      bindNumber(node, ['paddingTop', 'paddingBottom'], 'space/2')
      bindNumber(node, ['minHeight'], 'size/target')
      if (state === 'Disabled') node.opacity = 0.5
      labels.push(await text(node, 'Button', 'Body/Bold', variant === 'Primary' ? 'on-action' : 'text'))
      components.push(node)
    }
  }
  const set = finishSet(components, 'Button', 'button')
  set.description = 'Primary for the main action, Secondary for the rest. The border is required. In code: <Button variant="primary">.'
  const property = set.addComponentProperty('Label', 'TEXT', 'Button')
  for (const label of labels) label.componentPropertyReferences = { characters: property }
  return set
}

async function buildSegment(): Promise<ComponentSetNode> {
  const existing = findMade('segment')
  if (existing && existing.type === 'COMPONENT_SET') return existing
  const components: ComponentNode[] = []
  const labels: TextNode[] = []
  for (const state of ['Default', 'Hover', 'Selected']) {
    const node = layout(figma.createComponent(), 'HORIZONTAL', 0)
    node.name = `State=${state}`
    node.primaryAxisAlignItems = 'CENTER'
    node.counterAxisAlignItems = 'CENTER'
    const selected = state === 'Selected'
    if (selected) {
      node.fills = [paint('action')]
      node.strokes = [paint('action-border')]
      bindNumber(node, ['strokeWeight'], 'border-width/thick')
    } else if (state === 'Hover') node.fills = [paint('selected')]
    bindNumber(node, CORNERS, 'radius/sm')
    bindNumber(node, ['paddingLeft', 'paddingRight'], 'space/3')
    bindNumber(node, ['minHeight'], 'size/target')
    labels.push(
      await text(node, 'Option', selected ? 'Body/Bold' : 'Body/Regular', selected ? 'on-action' : 'text'),
    )
    components.push(node)
  }
  const set = finishSet(components, 'Segmented control option', 'segment')
  set.description = 'One option inside a segmented control. Exactly one is selected. In code: <SegmentedControl>.'
  const property = set.addComponentProperty('Label', 'TEXT', 'Option')
  for (const label of labels) label.componentPropertyReferences = { characters: property }
  return set
}

function finishSet(components: ComponentNode[], name: string, id: string): ComponentSetNode {
  const set = figma.combineAsVariants(components, figma.currentPage)
  set.name = name
  set.setPluginData(KEY, id)
  set.layoutMode = 'HORIZONTAL'
  set.primaryAxisSizingMode = 'AUTO'
  set.counterAxisSizingMode = 'AUTO'
  set.itemSpacing = 24
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 32
  set.fills = [paint('canvas')]
  return set
}

function instance(set: ComponentSetNode, variant: string, label: string): InstanceNode {
  const component = set.children.find((child) => child.name === variant)
  if (!component || component.type !== 'COMPONENT') throw new Error(`Missing variant ${variant}`)
  const node = component.createInstance()
  const property = Object.keys(node.componentProperties).find((key) => key.startsWith('Label'))
  if (property) node.setProperties({ [property]: label })
  return node
}

// ---------- The documentation board ----------

async function documentBrand(board: FrameNode) {
  const node = await section(
    board,
    'Makes systems human',
    'Visible rigour, delivered warmly. Every colour has a job, and colour has a budget.',
  )
  const jobs: [string, string, string, string][] = [
    ['Cream holds', '85–90% of any page. The canvas.', 'canvas', 'text'],
    ['Brown talks', 'About 10%. Text, icons and outlines.', 'text', 'canvas'],
    ['Lilac acts', 'Buttons, selection, focus and links.', 'action', 'on-action'],
    ['Butter glows', 'Highlights and drawings. Never clickable.', 'highlight', 'on-highlight'],
  ]
  const cards = stack('Colour jobs', 'HORIZONTAL', 16)
  node.appendChild(cards)
  for (const [title, detail, fill, ink] of jobs) {
    const card = stack(title, 'VERTICAL', 8)
    for (const side of PADDING) card[side as 'paddingTop'] = 24
    card.fills = [paint(fill)]
    card.strokes = [paint('border-control')]
    bindNumber(card, CORNERS, 'radius/md')
    cards.appendChild(card)
    await text(card, title, 'Heading/H3', ink, { width: 208 })
    await text(card, detail, 'Small/Regular', ink, { width: 208 })
  }
}

async function documentLooks(board: FrameNode, button: ComponentSetNode) {
  const node = await section(
    board,
    'Four looks',
    'Theme and contrast are separate settings, so high contrast works in both light and dark.',
  )
  const grid = stack('Looks', 'HORIZONTAL', 24)
  grid.layoutWrap = 'WRAP'
  grid.counterAxisSpacing = 24
  node.appendChild(grid)
  grid.layoutSizingHorizontal = 'FILL'
  for (let look = 0; look < LOOKS.length; look++) {
    const panel = stack(LOOKS[look], 'VERTICAL', 16)
    for (const side of PADDING) panel[side as 'paddingTop'] = 32
    panel.fills = [paint('canvas', look)]
    panel.strokes = [paint('border', look)]
    bindNumber(panel, CORNERS, 'radius/lg')
    grid.appendChild(panel)
    wearLook(panel, look)
    await text(panel, LOOKS[look], 'Small/Bold', 'text', { look })
    await text(panel, 'Rigour, delivered warmly', 'Heading/H3', 'text', { look, width: 440 })
    await text(panel, 'Links use lilac', 'Body/Regular', 'link', { look })
    await text(panel, 'Quieter text for captions.', 'Body/Regular', 'text-muted', { look })
    // Instances follow the panel's look only when all looks share a collection.
    if (semanticModes || look === 0) {
      const actions = stack('Actions', 'HORIZONTAL', 12)
      panel.appendChild(actions)
      actions.appendChild(instance(button, 'Variant=Primary, State=Default', 'Primary'))
      actions.appendChild(instance(button, 'Variant=Secondary, State=Default', 'Secondary'))
    }
    const strip = stack('Roles', 'HORIZONTAL', 8)
    panel.appendChild(strip)
    for (const role of ['canvas', 'surface', 'action', 'highlight', 'selected']) {
      swatch(strip, paint(role, look), 80, 48, look).name = role
    }
  }
}

async function documentRoles(board: FrameNode) {
  const node = await section(
    board,
    'Colour roles',
    'Design with these. Each role points at a raw colour, and only that link changes between looks. Swatches run: light, dark, light high contrast, dark high contrast.',
  )
  for (const role of DATA.roles) {
    const line = stack(role.name, 'HORIZONTAL', 24)
    line.counterAxisAlignItems = 'CENTER'
    node.appendChild(line)
    await text(line, role.name, 'Body/Bold', 'text', { width: 160 })
    const strip = stack('Swatches', 'HORIZONTAL', 8)
    line.appendChild(strip)
    role.aliases.forEach((alias) => {
      swatch(strip, bound(primitive.get(alias)), 48, 32).name = alias
    })
    await text(line, role.description, 'Small/Regular', 'text', { width: 380 })
    await text(line, role.aliases.join('  '), 'Small/Regular', 'text-muted', { width: 240 })
  }
}

async function documentPrimitives(board: FrameNode) {
  const node = await section(
    board,
    'Raw colours',
    'The full paint box. These are hidden from the colour picker on purpose, so designs use roles instead.',
  )
  const families = new Map<string, typeof DATA.primitives>()
  for (const item of DATA.primitives) {
    const family = item.name.includes('/') ? item.name.split('/')[0] : 'neutral'
    families.set(family, (families.get(family) || []).concat(item))
  }
  for (const [family, items] of Array.from(families)) {
    const line = stack(family, 'HORIZONTAL', 12)
    node.appendChild(line)
    await text(line, family, 'Body/Bold', 'text', { width: 72 })
    for (const item of items) {
      const cell = stack(item.name, 'VERTICAL', 4)
      line.appendChild(cell)
      swatch(cell, bound(primitive.get(item.name)), 88, 56)
      await text(cell, item.name.split('/').pop() || item.name, 'Small/Bold')
      await text(cell, item.hex, 'Small/Regular', 'text-muted')
    }
  }
}

async function documentContrast(board: FrameNode) {
  const node = await section(
    board,
    'Contrast',
    'Calculated from the tokens. Text needs 4.5:1, or 7:1 in high contrast. Borders and focus rings need 3:1. The site build fails if any pair drops below.',
  )
  const table = stack('Contrast table', 'VERTICAL', 8)
  node.appendChild(table)
  const widths = [340, 80, 100, 100, 160, 160]
  const cells = (values: string[]) => values.map((v, i): [string, number] => [v, widths[i]])
  await row(table, cells(['Pair', 'Kind', ...LOOKS]), 'Small/Bold')
  for (const pair of DATA.pairs) {
    await row(
      table,
      cells([`${pair.foreground} on ${pair.background}`, pair.kind, ...pair.ratios.map((r) => `${r}:1`)]),
    )
  }
}

async function documentType(board: FrameNode) {
  const node = await section(
    board,
    'Type',
    'Bricolage Grotesque for headings, Figtree for everything else. Sizes grow smoothly with the screen; the styles here use the largest size.',
  )
  for (const [name, style] of Array.from(textStyles)) {
    const line = stack(name, 'VERTICAL', 4)
    node.appendChild(line)
    await text(line, 'I make systems human', name)
    await text(line, `${name}. ${style.description}`, 'Small/Regular', 'text-muted')
  }
}

async function documentScale(board: FrameNode) {
  const node = await section(
    board,
    'Space, shape and size',
    'Spacing works in steps of 4px: space/4 is 16px. Every pressable thing is at least size/target tall.',
  )
  for (const item of DATA.numbers) {
    const line = await row(node, [[item.name, 180], [`${item.px}px`, 80]])
    if (item.group === 'space') {
      const bar = figma.createFrame()
      bar.name = 'Bar'
      bar.resize(item.px, 16)
      bar.fills = [paint('action')]
      line.appendChild(bar)
    } else if (item.group === 'radius') {
      const shape = swatch(line, paint('surface'), 96, 48)
      bindNumber(shape, CORNERS, item.name)
    }
  }
}

async function documentMotion(board: FrameNode) {
  const node = await section(
    board,
    'Motion',
    'Presses and menus spring; everything else is quick and quiet. All motion is removed when someone asks their device to reduce it. Figma cannot store easing as a variable, so these are reference values.',
  )
  for (const { name, value } of DATA.motion) {
    await row(node, [[name, 180], [value, 760]])
  }
}

async function documentComponents(
  board: FrameNode,
  button: ComponentSetNode,
  segment: ComponentSetNode,
) {
  const node = await section(
    board,
    'Components',
    'Two core parts to design with. The editable originals sit to the right of this board. The full library lives in Storybook.',
  )
  await text(node, 'Button', 'Heading/H3')
  const buttons = stack('Button examples', 'HORIZONTAL', 16)
  node.appendChild(buttons)
  for (const variant of ['Primary', 'Secondary']) {
    for (const state of ['Default', 'Hover', 'Disabled']) {
      buttons.appendChild(instance(button, `Variant=${variant}, State=${state}`, state))
    }
  }
  await text(
    node,
    'Always keep the border: lilac on cream is only 1.7:1, so the outline is what makes the button findable. Pressing shrinks it slightly, then it springs back.',
    'Body/Regular', 'text', { width: 720 },
  )
  await text(node, 'Segmented control', 'Heading/H3')
  const control = stack('Theme', 'HORIZONTAL', 4)
  bindNumber(control, PADDING, 'space/1')
  bindNumber(control, CORNERS, 'radius/md')
  control.strokes = [paint('border-control')]
  node.appendChild(control)
  control.appendChild(instance(segment, 'State=Selected', 'System'))
  control.appendChild(instance(segment, 'State=Default', 'Light'))
  control.appendChild(instance(segment, 'State=Default', 'Dark'))
  await text(
    node,
    'For choosing exactly one of a few options. Arrow keys move between them, and the selected one is marked by fill, border and bold text, never by colour alone.',
    'Body/Regular', 'text', { width: 720 },
  )
}

async function run() {
  // Reuse the page from last time, even if it has been renamed.
  let page = figma.root.children.find((p) => p.getPluginData(KEY) === 'page')
  if (!page) {
    try {
      page = figma.createPage()
      page.name = 'Design system'
    } catch {
      page = figma.currentPage // The plan's page limit is reached.
    }
    page.setPluginData(KEY, 'page')
  }
  await figma.setCurrentPageAsync(page)

  allVariables = await figma.variables.getLocalVariablesAsync()
  allCollections = await figma.variables.getLocalVariableCollectionsAsync()
  buildPrimitives()
  buildNumbers()
  buildSemantic()
  await buildTextStyles()
  await buildShadows()

  const button = await buildButton()
  const segment = await buildSegment()

  const old = findMade('board')
  const board = stack('Documentation', 'VERTICAL', 48)
  page.appendChild(board)
  if (old) {
    board.x = old.x
    board.y = old.y
  } else {
    button.x = WIDTH + 120
    button.y = 0
    segment.x = WIDTH + 120
    segment.y = button.height + 64
  }
  try {
    await documentBrand(board)
    await documentLooks(board, button)
    await documentRoles(board)
    await documentPrimitives(board)
    await documentContrast(board)
    await documentType(board)
    await documentScale(board)
    await documentMotion(board)
    await documentComponents(board, button, segment)
  } catch (error) {
    board.remove() // Leave the previous board untouched.
    throw error
  }
  // Swap only once the new board is complete.
  board.setPluginData(KEY, 'board')
  if (old) old.remove()
  figma.viewport.scrollAndZoomIntoView([board])

  const notes = ['Design system documented.']
  if (!semanticModes) notes.push('Your plan limits modes, so each look has its own collection.')
  if (missingFonts.size) notes.push(`Used Inter in place of: ${Array.from(missingFonts).join(', ')}.`)
  return notes.join(' ')
}

run().then(
  (message) => figma.closePlugin(message),
  (error) => {
    console.error(error)
    figma.closePlugin(`Something went wrong: ${error instanceof Error ? error.message : error}`)
  },
)
