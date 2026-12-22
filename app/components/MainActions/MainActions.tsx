import { site } from '../../../content/site'
import { glideToSection } from '../../lib/smooth-scroll'
import { ButtonLink } from '../Button/Button'

const { talk, about } = site.actions

/** The parent decides how the two buttons are laid out. */
export function MainActions() {
  return (
    <>
      <ButtonLink to={talk.to}>{talk.label}</ButtonLink>
      <ButtonLink variant="secondary" to={about.to} onClick={() => glideToSection(about.to)}>
        {about.label}
      </ButtonLink>
    </>
  )
}
