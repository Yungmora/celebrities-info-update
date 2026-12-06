
function CelebrityProfile({ celebrity, onBack }) {
  if (!celebrity) return null

  return (
    <section className="celebrity-profile">
      <button
        type="button"
        className="back-button"
        onClick={onBack}
      >
        ← Back to search
      </button>

      <div className="profile-header">
        <div className="profile-image">
          {celebrity.image ? (
            <img
  src={celebrity.image}
  alt={celebrity.name}
  className={`celebrity-photo celebrity-photo-${celebrity.id}`}
/>
          ) : (
            <div className="image-placeholder">
              {celebrity.stageName.charAt(0)}
            </div>
          )}
        </div>

        <div className="profile-identity">
          <p className="eyebrow">CELEBRITY PROFILE</p>
          <h1>{celebrity.name}</h1>
          <h3>{celebrity.profession}</h3>
          <p>{celebrity.sector}</p>

          {celebrity.sport && <p>Sport: {celebrity.sport}</p>}

          <span className="profile-status">{celebrity.status}</span>
        </div>
      </div>

      <div className="profile-content">
        <section className="profile-section">
          <h2>Biography</h2>
          <p>{celebrity.biography || 'Biography information has not yet been added.'}</p>
        </section>

       

<section className="profile-section">
  <h2>Career History</h2>
  {celebrity.career.length > 0 ? (
    <ul>
      {celebrity.career.map((item, index) => (
        <li
          key={
            typeof item === 'string'
              ? `career-${celebrity.id}-${index}`
              : item.id
          }
        >
          {typeof item === 'string'
            ? item
            : (
              <>
                <strong>{item.date}</strong> — {item.description}
              </>
            )}
        </li>
      ))}
    </ul>
  ) : (
    <p>Career information has not yet been added.</p>
  )}
</section>



       

<section className="profile-section">
  <h2>Achievements and Recognition</h2>
  {celebrity.achievements.length > 0 ? (
    <ul>
      {celebrity.achievements.map((item, index) => (
        <li
          key={
            typeof item === 'string'
              ? `achievement-${celebrity.id}-${index}`
              : item.id
          }
        >
          {typeof item === 'string'
            ? item
            : (
              <>
                <strong>{item.date}</strong> — {item.description}
              </>
            )}
        </li>
      ))}
    </ul>
  ) : (
    <p>Achievements have not yet been added.</p>
  )}
</section>



        <section className="profile-section">
          <h2>Professional Information</h2>
          {Object.keys(celebrity.professionalDetails).length > 0 ? (
            <ul>
              {Object.entries(celebrity.professionalDetails).map(
                ([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value}
                  </li>
                )
              )}
            </ul>
          ) : (
            <p>Additional professional information is not yet available.</p>
          )}
        </section>

        <section className="profile-section">
          <h2>Latest Updates</h2>
          {celebrity.updates.length > 0 ? (
            celebrity.updates.map((update, index) => (
              <article key={index}>
                <h3>{update.title}</h3>
                <p>{update.date}</p>
                <p>{update.description}</p>
              </article>
            ))
          ) : (
            <p>No verified updates have been added yet.</p>
          )}
        </section>

        <section className="profile-section">
          <h2>Sources and References</h2>
          {celebrity.sources.length > 0 ? (
            <ul>
              {celebrity.sources.map((source, index) => (
                <li key={index}>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>References have not yet been added.</p>
          )}
        </section>
      </div>
    </section>
  )
}

export default CelebrityProfile
