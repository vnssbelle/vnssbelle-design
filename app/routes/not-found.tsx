import { Link } from 'react-router'

export const meta = () => [{ title: 'Page not found · vnssbelle' }]

export default function NotFound() {
  return (
    <div className="flow">
      <h1>This page wandered off.</h1>
      <p>
        <Link to="/">Go back home</Link>
      </p>
    </div>
  )
}
