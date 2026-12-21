import { Link } from 'react-router'

export const meta = () => [
  { title: 'vnssbelle' },
  { name: 'description', content: 'Design systems, made human.' },
]

export default function Home() {
  return (
    <div className="flow">
      <h1>I make systems human.</h1>
      <p>Placeholder introduction. The real words arrive in the polish step.</p>
      <p>
        <Link to="/work">See the work</Link> or <Link to="/system">explore the system</Link>.
      </p>
    </div>
  )
}
