'use client';

import { useRouter } from "next/navigation";
import { Product } from "../../types";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();

  return (
    <article className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="cardImage"
      />

      <div className="cardBody">
        <span className="badge">{product.category}</span>
        <h2>{product.title}</h2>
        <p className="price">{product.price.toFixed(2)}€</p>

        <button
          className="detailButton"
          onClick={() => router.push(`/product/${product.id}`)}
        >
          Ver detalles
        </button>
      </div>
    </article>
  );
};

export default ProductCard;