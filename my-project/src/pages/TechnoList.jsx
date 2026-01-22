import TechnoItem from "../components/TechnoItem";
export default function TechnoList(props){
  const{technos, handleDeleteTechno} = props;

    return(
      <div className="text-center w-full">
        <h1 className="text-2xl font-bold text-white">
        All Technos</h1>
        <p className="text-sm text-white">
            TODO afficher toutes les technologies ajoutées
        </p>
        <div>
           {
            technos.map(techno =>(
             <TechnoItem techno={techno} key={techno.technoid}
                         handleDeleteTechno={handleDeleteTechno}/>
            )
          )
           }
        </div>
      </div>
    ); 
}