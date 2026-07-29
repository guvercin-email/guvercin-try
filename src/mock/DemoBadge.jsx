import './DemoBadge.css'

// Sits next to the search bar in the demo build only. The whole point of this
// site is that it feels like the real client, which is exactly why it has to
// say so somewhere calm and permanent rather than behind a dismissable banner.
export default function DemoBadge() {
  return (
    <div
      className="demo-badge"
      title="This is a live demo of the guvercin interface. Every screen is the real app, but there is no mail server behind it — nothing you write is sent, and nothing leaves your browser."
    >
      <span className="demo-badge__pill">Demo</span>
      <span className="demo-badge__text">
        Everything works — nothing actually sends.
      </span>
    </div>
  )
}
