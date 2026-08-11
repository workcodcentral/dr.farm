import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h4>Dr. Farm Fabricators</h4>
          <p>Machine design and engineering for agro-processing. Posho mills, silage choppers, feed mixers, crushers, maize shellers, groundnut roasters, sugarcane crushers and more — built in Kariobangi, Nairobi.</p>
          <p className={styles.motto}>Quality Through Integrity</p>
        </div>
        <div>
          <h4>Sitemap</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Machines</Link></li>
            <li><Link to="/process">Process</Link></li>
            <li><Link to="/catalogue">Catalogue</Link></li>
          </ul>
        </div>
        <div>
          <h4>Machines</h4>
          <ul>
            <li><Link to="/services">Posho Mills</Link></li>
            <li><Link to="/services">Silage Choppers</Link></li>
            <li><Link to="/services">Sugarcane Crushers</Link></li>
            <li><Link to="/services">Feed Mixers</Link></li>
          </ul>
        </div>
        <div>
          <h4>Workshop Location</h4>
          <p>Kamunde Road, off Bishop Otunga Road<br />Near Kariobangi Roundabout<br />Nairobi, Kenya</p>
          <p className={styles.contact}>+254 101 910 146<br />drfarmfabricatorsandengineers@gmail.com</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} DR. FARM FABRICATORS &amp; ENGINEERING WORKS. ALL RIGHTS RESERVED.</span>
        <div className={styles.socials}>
          <a href="https://www.facebook.com/profile.php?id=61592939520577" target="_blank" rel="noreferrer">FACEBOOK</a>
          <a href="https://www.instagram.com/drfarmfabricators/" target="_blank" rel="noreferrer">INSTAGRAM</a>
          <a href="https://wa.me/254101910146" target="_blank" rel="noreferrer">WHATSAPP</a>
          <a href="https://www.tiktok.com/@drfarmengineering" target="_blank" rel="noreferrer">TIKTOK</a>
        </div>
      </div>
    </footer>
  )
}
