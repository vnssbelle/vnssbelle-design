import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import { Popover } from '../Popover/Popover'
import { Text } from '../Text/Text'
import styles from './AskMe.module.css'

/** Placeholder for the chat, where visitors will ask questions and leave messages. */
export function AskMe() {
  return (
    <Popover
      title="Ask about me"
      align="end"
      trigger={
        <Button variant="text" aria-label="Ask about me" className={styles.trigger}>
          <Icon name="spark" />
        </Button>
      }
    >
      <Text>Placeholder. A chat goes here, for questions and messages to me.</Text>
    </Popover>
  )
}
