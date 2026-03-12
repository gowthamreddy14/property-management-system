import React,{useState,useEffect} from "react";
import axios from "axios";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddProperty from "./components/AddProperty";
import PropertyList from "./components/PropertyList";

function App(){

const [loggedIn,setLoggedIn]=useState(false);
const [properties,setProperties]=useState([]);

const fetchProperties=async()=>{

const res=await axios.get("http://localhost:5000/api/property");

setProperties(res.data);

};

useEffect(()=>{

fetchProperties();

},[]);

if(!loggedIn){

return <Login setLoggedIn={setLoggedIn}/>

}

return(

<div style={{padding:"20px"}}>

<Dashboard properties={properties}/>

<AddProperty refresh={fetchProperties}/>

<PropertyList
properties={properties}
refresh={fetchProperties}
/>

</div>

);

}

export default App;