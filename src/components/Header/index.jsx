import './style.css'
function Header({titulo}) {
  return (
    <header>
      <h1>
        {titulo ? titulo: 'nao passou algo'}
      </h1>
    </header>
  )
}
export default Header;