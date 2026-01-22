import { useState } from "react";

export default function TechnoAdd(props){
  // creation d'un object
  const[techno, setTechno] = useState({
    technoname: '',
    technocategory: '',
    technodescription: '',
  }); 

  // recuperation de handleAddTechno
  const { handleAddTechno} = props; 
   
  // creation d'une fonction de soumession
   function handleSubmit(evt){
    evt.preventDefault(); //evite le rafrechissement de la page
    handleAddTechno(techno);
    setTechno({
       technoname: '',
       technocategory: '',
       technodescription: '',
    })
   }
   
   function handlechange(evt){
    const { name, value} = evt.target;
    setTechno({...techno, [name]: value});
   }

    return(
        //partie formulaire
       <div>
         <h1 className="text-center text-2xl font-bold w-full text-white">
            Add a Techno
         </h1>
         <div>
           <form onSubmit={(evt) => handleSubmit (evt )}>
            <div className="grid grid-cols-1 p-5 gap-2">
              <label htmlFor="technoname" className="text-white">
                Nom:</label>
              <input type="text"
                     value={techno.technoname}
                     onChange={(evt) => handlechange(evt)}
                     className="border rounded px-2 py-2"
                     name="technoname"
                     placeholder="Votre nom"
                     id="techno-name"/>
              <label htmlFor="technoname" className="text-white">
                Category:</label>
              <select name="technocategory"
                      value={techno.technocategory}
                      onChange={(evt) =>handlechange(evt)}
                      className="border rounded px-2 py-2"
                      id="technocategory">
                <option value="">
                    Select a category
                </option>
                 <option value="front">
                    Front
                </option>
                 <option value="back">
                    Back
                </option>
                 <option value="fullstack">
                    Fullstack
                </option>
              </select>
              <label htmlFor="technodescription" className="text-white">
                    Description:</label>
              <textarea name="technodescription"
                        value={techno.technodescription}
                        onChange={(evt) => handlechange(evt)}
                        className="border rounded"
                        placeholder="votre description"
                         id="technodescription"
                         color="30"
                         rows="10"></textarea>
              
              <input type="submit"
                className="border rounded px-2 py-2 bg-green-600
                           hover:bg-lime-700 cursor-pointer"
                     value="Add Techno"/>
              </div>
           </form>
         </div>
       </div>
    );
}