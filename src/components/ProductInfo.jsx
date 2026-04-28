function ProductInfo(){
    const product = {
        name:"laptop",
        price:"$1200",
        availability:"In Stock"
    }
    return(
        <div>
            <h2>
               Name: {product.name}<br/>
                Price: {product.price}<br/>
                Availability: {product.availability}
            </h2>
        </div>
    )
}
export default ProductInfo;