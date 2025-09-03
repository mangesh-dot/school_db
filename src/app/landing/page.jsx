"use client";
import Link from "next/link";
import { useState } from "react";
import styles from "./landing.module.css";

export default function LandingPage() {
  const [menuState, setMenuState] = useState("closed"); 
  // possible values: closed | opening | closing

  const toggleMenu = () => {
    if (menuState === "opening") {
      setMenuState("closing");
      setTimeout(() => setMenuState("closed"), 400); // match animation duration
    } else {
      setMenuState("opening");
    }
  };

  const closeMenu = () => {
    setMenuState("closing");
    setTimeout(() => setMenuState("closed"), 400);
  };

  return (
    <div className={styles.landing}>
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>School Manager</div>

        {/* Hamburger */}
        <div
          className={`${styles.hamburger} ${
            menuState === "opening" ? styles.active : ""
          }`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Mobile Menu */}
        <div
          className={`${styles.navLinks} ${
            menuState === "opening"
              ? styles.active
              : menuState === "closing"
              ? styles.closing
              : ""
          }`}
        >
          <Link href="/" className={styles.navLink} onClick={closeMenu}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link href="/addSchool" className={styles.navLink} onClick={closeMenu}>
            <i className="fas fa-plus-circle"></i>
            <span>Add School</span>
          </Link>
          <Link href="/showSchools" className={styles.navLink} onClick={closeMenu}>
            <i className="fas fa-school"></i>
            <span>View Schools</span>
          </Link>
          <Link href="/test-api" className={styles.navLink} onClick={closeMenu}>
            <i className="fas fa-plug"></i>
            <span>Test API</span>
          </Link>
        </div>
      </nav>

      {/* Background Blur Overlay */}
      <div
        className={`${styles.overlay} ${
          menuState === "opening" ? styles.active : ""
        }`}
        onClick={closeMenu}
      ></div>

      <main className={styles.content}>
        <h2>Welcome to School Management System</h2>
        <p>Select a section above to continue.</p>


      </main>
    </div>
    </div>
  
  );
}
