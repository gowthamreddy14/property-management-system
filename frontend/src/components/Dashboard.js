import React from "react";

function Dashboard({properties}){

return(

<div>

<h1>Admin Dashboard</h1>

<h3>Total Properties: {properties.length}</h3>

</div>

);

}

export default Dashboard;