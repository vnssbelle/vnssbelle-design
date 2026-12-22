import { site } from '../../../content/site'
import { CopyButton } from '../CopyButton/CopyButton'
import { Link } from '../Link/Link'
import { Stack } from '../Stack/Stack'

interface ContactLinksProps {
  linkedIn?: string
  email?: string
}

/** Shows whichever details are filled in in `content/site.ts`, or nothing at all. */
export function ContactLinks({ linkedIn = site.linkedIn, email = site.email }: ContactLinksProps) {
  if (!linkedIn && !email) return null
  return (
    <Stack direction="row" gap={4} align="center">
      {linkedIn && <Link to={linkedIn}>LinkedIn</Link>}
      {email && <CopyButton text={email} label="Copy Email" variant="text" />}
    </Stack>
  )
}
