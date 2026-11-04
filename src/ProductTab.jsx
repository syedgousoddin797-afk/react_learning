import Product from "./Product";

function ProductTab({ phone, price }) {
    return (
        <>
            {phone.map((item,index)=>(
                <Product 
                key = {index}
                phone = {item}
                price= {price[index]}
                />
            ))}
        </>
    );
}

export default ProductTab;