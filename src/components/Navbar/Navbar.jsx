// Navbar component — Owner: Patrick Rucker
// Navigation toolbar with links to Search, History, and Saved pages
// Includes active page indicator and New Search button

import styles from './Navbar.module.css'
import print from '../DownloadButton/print.css'

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={print.noprint}>
        <p>Navbar placeholder</p>
      </div>
    </nav>
  )
}

export default Navbar
