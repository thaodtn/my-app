import {products} from "../page"

export default async function ProductDetailPage({ params }) {
    const { slug } = await params;
    console.log(slug);
    //http://localhost:3000/products/phone/1
    const category = slug[0];
    const productId = slug[1];

    const product = products.find((p) => p.category === category && p.id === parseInt(productId));

    console.log(product);
    return (
        <div>
            <h2>Product Detail Page</h2>
            {product? 
            <>
                <h3>Name: {product.name}</h3>
                <p>Category: {product.category}</p>
            </> : 
            <>
                <p>Khong tim thay san pham</p>
            </>}

        </div>
    )
}