import React,{useEffect,useState} from "react";
export function ShowList2(){
    const [num,setNum]=useState(0);
    const [str,setStr]=useState("");
    const [bool,setBool]=useState(false);
    const [arr,setArr]=useState([]);

    const [brand,setBrand]=useState("All");
    const [products,setProducts]=useState([]);

    useEffect(()=>{},[]);//blank dependency array  if not there toh baar baar chalega
//useeffect is the side code jo bahar se late hae 
    useEffect(()=>{
        const data=localStorage.getItem("products");
        if(data){
            setProducts(JSON.parse(data));
        }

    },[]);
//filter
const filteredProducts=brand ==="All" ? products : products.filter((products)=>products.brand ===brand);

return(
    <section className="fyc">
        <div className="b1" style={{ padding:"1rem" }}>
            <h3>Product List</h3>
            {/* Controlled component */}
            <label>Select Brand: </label>


            <select value={brand} onChange={(e)=>setBrand(e.target.value)}>
                <option value="All">All</option>
                <option value="Levis">Levis</option>
                <option value="Wrangler">Wrangler</option>
                <option value="Pepe">Pepe</option>
            </select>
            <div className="bg1" style={{marginTop:"0.5rem"}}>
                <span>Item Code</span>
                {brand ==="All" && <span> Brand </span>}
                <span>Price(Rs.)</span>
            </div>
            {filteredProducts.map((products)=>(
                <div key={products.id}>
                    <span>{products.id}</span>
                    {brand ==="All" && <span>{products.brand}</span>}
                    <span>{products.price}</span>
                    </div>
            ))}
        </div>
    </section>
);   
}