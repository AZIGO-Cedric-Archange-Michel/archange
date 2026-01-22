export default function TechnoItem(props){
    const {techno, handleDeleteTechno} = props;
    return(
           <div key={techno.technoid} className="p-5">
               <div className="p-5 text-white
                                   bg-cyan-500
                                   border-blue-700
                                   hover:bg-cyan-900
                                   shadow-2xl rounded-md">
                 <h2 className="font-bold">Nome:</h2>
                 <h3>{techno.technoname}</h3>
                 <h2 className="font-bold">Category:</h2>
                 <h3>{techno.technocategory}</h3>
                 <h2 className="font-bold">Description:</h2>
                 <h3>{techno.technodescription}</h3>
                 <div>
                    <button className="border-red-700 px-10 py-2 
                                       rounded bg-red-800 
                                       cursor-pointer"
                            onClick={() =>handleDeleteTechno(techno.technoid)}>
                        Delete
                    </button>
                 </div>
               </div>
            </div>
    );
}