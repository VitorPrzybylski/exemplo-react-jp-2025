import { Link } from 'react-router-dom'
import './style.css'
import '../../components/Header'

function About(){
    return(
        <>
            <h1>Segunda Página</h1>
            <Link to= '/'>
                <button type="button">Navegar para Home</button>
            </Link>
        </>
    )
}
export default About