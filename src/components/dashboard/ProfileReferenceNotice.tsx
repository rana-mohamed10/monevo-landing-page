import DeviceStatusBar from './DeviceStatusBar'

export default function ProfileReferenceNotice() {
  return (
    <main className="dashboard-page dashboard-profile-reference">
      <DeviceStatusBar variant="home" />
      <section className="profile-reference-notice">
        <h1>Profile</h1>
        <p>
          The supplied Figma file includes the Profile navigation state, but no Profile screen
          frame. Share the Profile frame to implement this destination without inventing its
          layout or content.
        </p>
      </section>
    </main>
  )
}
