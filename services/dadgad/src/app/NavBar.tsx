"use client"
import Link from 'next/link';
import Image from 'next/image';
import myImage from './logo.png';
import { appName } from './services/envConfig';

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg dadgad-navbar">
      <div className="container">
        <Link href="/" className="nav-link navbar-brand d-flex align-items-center gap-2">
          <Image
            src={myImage}
            alt=""
            aria-hidden="true"
            className="dadgad-navbar__logo"
            style={{ width: '30px', height: 'auto' }}
          />
          <span>{appName}</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link href="/about" className="nav-link">About</Link>
            </li>
            <li className="nav-item">
              <Link href="/search" className="nav-link">Search</Link>
            </li>
            <li className="nav-item">
              <Link href="/history" className="nav-link">History</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
