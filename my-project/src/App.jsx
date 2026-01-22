import { Routes, Route } from 'react-router-dom';
import { useState,useEffect } from 'react';

import Home from './pages/Home'
import Menu from './components/Menu'
import TechnoAdd  from './pages/TechnoAdd'
import './index.css'
import TechnoList from './pages/TechnoList';
import { Router } from 'react-router-dom';
import Responsible from './components/Responsible';
import {v4 as uuidv4} from 'uuid';
//import {userLocalStorage} from './hooks/userLocalStorage';


function App() {
           // creation d'evement de retour
     const[technos, setTechnos] = useState([]);//creation d'un tableau
         // useState: permet de creer un gette et sette
        // setTechnos:permet de faire la modification de technos    
      
    // const STORAGE_KEY = 'technos';
   //  const [storedTechnos, setStoredTechnos] = userLocalStorage(STORAGE_KEY, [])

      useEffect(() =>{
        console.log('useEffect with[]')
      }, []);

      useEffect(() => {
          console.log('useEffect with [technos]')
         // setStoredTechnos(technos)
      }, [technos]);

      //    creation d'une fonction techno
      function handleAddTechno(techno){
          console.log('handleAddTechno', techno);
          setTechnos([...technos, {...techno, technoid: uuidv4}]);
      }
      
      function handleDeleteTechno(id){
          setTechnos(technos.filter((tech) =>tech.technoid !== id));
      }


   return(
     // partie principale du projet
    <div className='w-full h-screen'>
     {/* position fixe de partie navigation */}
       <Menu />
       {/* les liens de passages */}
     <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/add" element={ <TechnoAdd handleAddTechno={handleAddTechno}/>}/>
        <Route path="/list" element={<TechnoList technos={technos} handleDeleteTechno={handleDeleteTechno}/>}/>
     </Routes>
     <Responsible />
    </div>
 );
}
export default App
