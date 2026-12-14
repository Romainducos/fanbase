import { useParams } from "react-router";



function CharacterDetail() {
  
    const {id} = useParams();
  
    return (  
    
    <h1>Personnage n° {id}</h1>

  )
}



export default CharacterDetail