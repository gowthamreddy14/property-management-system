import React from "react";
import axios from "axios";

function PropertyList({properties,refresh}){

const deleteProperty=async(id)=>{

await axios.delete(`http://localhost:5000/api/property/${id}`);

refresh();

};

return(

<div>

<h2>Property List</h2>

{properties.map(p=>(

<div key={p._id}>

<h3>{p.name}</h3>
<p>{p.location}</p>
<p>{p.price}</p>

<img src={p.image} width="200"/>

<br/>

<button onClick={()=>deleteProperty(p._id)}>Delete</button>

<hr/>

</div>

))}

</div>

);

}

export default PropertyList;