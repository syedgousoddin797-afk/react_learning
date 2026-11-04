import React from "react";

function Product({phone, price}){

        return(
            <>
                <h2>{phone}</h2>
                <p>{price}</p>
            </>
        )
}


export default Product;