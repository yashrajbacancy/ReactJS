import ProductCard from "../components/ProductCard";
import { useSelector } from "react-redux";
import type { CartItem, Product } from "../types";
import type { StateType } from "../redux/store";

type props={
    products:Product[]
}
function Products({ products }:props) {

    const items=useSelector<StateType,CartItem[]>(store=>store.cart?store.cart.items:[])


  return (
    <>
      <div className="grid">
        {products.map((product:Product) => {
            const inCart=items.find((item:Product)=>product.id===item.id)
          return (
            <ProductCard
              key={product.id}
              product={product}
              inCart={inCart}
            />
          );
        })}
      </div>
    </>
  );
}

export default Products;