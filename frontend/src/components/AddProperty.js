import React,{useState} from "react";
import axios from "axios";

function AddProperty({refresh}){

const [name,setName]=useState("");
const [location,setLocation]=useState("");
const [price,setPrice]=useState("");
const [image,setImage]=useState("");

const addProperty=async()=>{

await axios.post("http://localhost:5000/api/property/add",{

name,
location,
price,
image

});

refresh();

};

return(

<div>

<h2>Add Property</h2>

<input placeholder="Name"
onChange={(e)=>setName(e.target.value)}/>

<input placeholder="Location"
onChange={(e)=>setLocation(e.target.value)}/>

<input placeholder="Price"
onChange={(e)=>setPrice(e.target.value)}/>

<input placeholder="Image URL"
onChange={(e)=>setImage(e.target.value)}/>

<button onClick={addProperty}>Add</button>

</div>

);

}

export default AddProperty;