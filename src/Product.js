import { useState } from "react"
import "./App.css"
const Product=({id,title,price,description,category,image,remove,update})=>{

    let [newprice,setprice]=useState("")
    const handlenprice=(e)=>{
        setprice(e.target.value)

    }
    return(<div className="item">
    <h1>{id}</h1>
    <h2>{title}</h2>
    <h3>description:{description}</h3>
    <h3>Price: {price}</h3>
    <h3>Category:{category}</h3>
    <img src={image} alt="product"/>

    <button onClick={()=>remove(id)}>Remove</button>
    <input type="number" placeholder="new price" onChange={handlenprice}/>
    <button onClick={()=>update(id,newprice)}>Update</button>

    </div>)
}

export default Product