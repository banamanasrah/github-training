

function AuthLayout({
  children,
  eyebrow = "New reader",
  heading = "Make yourself at home",
  text = "Save books, plan visits and keep a shelf that's all yours.",
}) {
  return (

    <main className="auth-page">
      <div className="auth-content">

        <header className="auth-brand">
          <h1>The Shelf</h1>
          <p>Your little reading corner</p>
        </header>

        <section className="auth-card">
          {children}
        </section>

        <div className="auth-plaid-panel" aria-hidden="true">


          <div className="plaid-book plaid-book--back">
            <div className="plaid-book-pages"></div>
          </div>
          <div className="plaid-book plaid-book--front">
            <div className="plaid-book-pages"></div>
          </div>

          <div className="plaid-note">
            <span className="plaid-note-eyebrow">{eyebrow}</span>
            <h2 className="plaid-note-title">{heading}</h2>
            <p className="plaid-note-text">{text}</p>
          </div>
        </div>

      </div>
    </main>
  );
}

export default AuthLayout;



