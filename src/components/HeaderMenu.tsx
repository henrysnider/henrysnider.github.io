import '../styles/header.css';
import { useState } from 'react';

function HeaderMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <nav className="header-menu">
        <b className="header-item header-title">Henry Snider</b>
        <button
          className="header-menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="header-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          Menu
        </button>
        <div id="header-navigation" className={`header-nav${isOpen ? ' header-nav-open' : ''}`}>
          <a className="header-item header-navitem" href="/">About</a>
          {/*<a className="header-item header-navitem" href="/flashcards">Flashcards</a> */}
          <a className="header-item header-navitem" href="/viewer?pdf=Henry%20Snider.pdf">Resumé</a>
          <a className="header-item header-navitem" href="/#contact">Contact</a>
        </div>
      </nav>
    );
}

export default HeaderMenu