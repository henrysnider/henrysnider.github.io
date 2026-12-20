import '../styles/header.css';

function HeaderMenu() {
    return (
      <nav className="header-menu">
        <b className="header-item header-title">Henry Snider</b>
        <div className="header-nav">
          <a className="header-item header-navitem" href="/">About</a>
          <a className="header-item header-navitem" href="/flashcards">Flashcards</a>
          <a className="header-item header-navitem" href="/viewer?pdf=henrysnider.pdf">Resumé</a>
          <a className="header-item header-navitem" href="/#contact">Contact</a>
        </div>
      </nav>
    );
}

export default HeaderMenu