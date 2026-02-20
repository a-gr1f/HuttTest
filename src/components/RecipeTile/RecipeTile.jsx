// RecipeTile component — Owner: Miguel Alvarez
// Individual recipe card with name, thumbnail, summary, and link
// Includes DownloadButton for PDF/print functionality

import styles from './RecipeTile.module.css'
import DownloadButton from '../DownloadButton/DownloadButton'

function RecipeTile() {
  return (
    <div className={styles.recipeTile}>
      <p>RecipeTile placeholder</p>
      <DownloadButton />
    </div>
  )
}

export default RecipeTile
