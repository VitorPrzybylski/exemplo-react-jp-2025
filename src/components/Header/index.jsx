import { Link, Links } from 'react-router-dom';
import './style.css'
function Header() {
  return (
    <header>
      <h1>
        {/* {titulo ? titulo: 'nao passou algo'} */}
        Minha página React
        </h1>
        <nav>
          <ul>
            <Link to='/'>
              <li>Home</li>
            </Link>
            <Link to='/about'>
              <li>Sobre</li>
            </Link>
          </ul>
        </nav>
    </header>
  )
}
export default Header;