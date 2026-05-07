import { useState,useEffect } from "react"
import Product from "./Product"
const App=()=>{



let [products,setproducts]=useState([])
let [Fproducts,setFproducts]=useState([])
let[search,setsearch]=useState("")

let [id,setid]=useState(0);
let [title,settitle]=useState("")
let[price,setprice]=useState(0)
let [description,setdes]=useState("")
let [image,setimage]=useState("")
let [category,setcat]=useState("")


const handleid=(e)=>{
  setid(e.target.value)
}

const handletitle=(e)=>{
  settitle(e.target.value)
}
const handleprice=(e)=>{
  setprice(e.target.value)
}
const handledes=(e)=>{
  setdes(e.target.value)
}


const handleimage=(e)=>{
  setimage(e.target.value)
}
const handlecat=(e)=>{
  setcat(e.target.value)
}

const add=()=>{
  let data= {id,title,description,price,image,category}
  setproducts([data,...products])

}
const remove=(id)=>{
  setproducts(products.filter((p)=>{
    if(p.id!=id){
      return p

    }
  })
)
}
const update=(id,newprice)=>{
  setproducts(products.map((p)=>{
    if(p.id===id){
      p.price=newprice
      return p
    }
    return p
  }))
}




const handlesearch=(e)=>{
  setsearch(e.target.value)
}
useEffect(()=>{
  setFproducts(products.filter((p)=> p.category.toLowerCase().includes(search.toLowerCase())))



},[search])

useEffect(()=>{
  fetch("https://fakestoreapi.com/products")
      .then((res)=>res.json())
      .then((data)=>setproducts(data))
      .catch((err)=>console.log(err))
                 

},[])

  return(<>

  <div className="item">
 
  <h2>Product Form</h2>
 
  <label>ID</label><br/>
  <input type="number" placeholder="Enter id" onChange={handleid}/>
  <br/><br/>
 
  <label>Title</label><br/>
  <input type="text" placeholder="Enter title" onChange={handletitle} />
  <br/><br/>
 
  <label>Price</label><br/>
  <input type="number" placeholder="Enter price" onChange={handleprice}/>
  <br/><br/>
 
  <label>Description</label><br/>
  <textarea placeholder="Enter description" onChange={handledes}></textarea>
  <br/><br/>
 
  <label>Image</label><br/>
  <input type="text" placeholder="Enter image url" onChange={handleimage} />
  <br/><br/>
 
  <label>Category</label><br/>
  <input type="text" placeholder="Enter category" onChange={handlecat} />
  <br/><br/>
 
  <button onClick={add}>Add Product</button>
 
</div>
 
  <input type="text" placeholder="search by" onChange={handlesearch}/>
  {
  search.length>0?
  Fproducts.map((p)=><Product id={p.id}  title={p.title}price={p.price} description={p.description} category={p.category} image={p.image} remove={remove} update={update}/>):
  products.map((p)=> <Product id={p.id}  title={p.title}price={p.price} description={p.description} category={p.category} image={p.image} remove={remove} update={update}/>)
  
  }
  
  
  </>)
}

export default App