import './style.css'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import List from '../../components/List'
import Imagem from '../../components/Imagem'
import Form from '../../components/Form'
import { Link } from 'react-router-dom'

function Home(){

  return (
    <>
      <main>
     <Link to='/about'>
        <button type="button">Navegar</button>
     </Link>
      <List titulo="Batata" exibirPrimeiraLista={true}/>
      <List titulo="Aipim"/>
      <Form/>
      <Imagem/>
      </main>
    </>
  )
}


export default Home