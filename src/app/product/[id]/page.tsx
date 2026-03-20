'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import SectionContainer from "../../components/SectionContainer";
import { getProductById } from "../../../lib/api/product";
import { Product } from "../../../types";

const ProductDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  useEffect(() => {
    getProductById(String(params.id))
      .then((data) => {
        setProduct(data);
        setCurrentIndex(0);
      })
      .catch((error) => {
        console.error("Error al cargar producto:", error);
      });
  }, [params.id]);

  if (!product) {
    return (
      <main className="container">
        <SectionContainer>
          <p>Cargando producto...</p>
        </SectionContainer>
      </main>
    );
  }
  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };
  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLImageElement>) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLImageElement>) => {
    setTouchEnd(e.changedTouches[0].clientX);

    if (touchStart - e.changedTouches[0].clientX > 50) {
      nextImage();
    }

    if (touchStart - e.changedTouches[0].clientX < -50) {
      prevImage();
    }
  };

  return (
    <main className="container">
      <button className="backButton" onClick={() => router.push("/")}>
        Volver
      </button>

      <SectionContainer>
        <div className="detail">
          <div className="detailGallery">
            <div className="mainImageContainer">
              <button className="arrowButton" onClick={prevImage}>
                {"<"}
              </button>

              <img
                src={product.images[currentIndex]}
                alt={product.title}
                className="detailMainImage"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              />

              <button className="arrowButton" onClick={nextImage}>
                {">"}
              </button>
            </div>

            <div className="detailImages">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="detailThumb"
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
          </div>

          <div className="detailInfo">
            <span className="badge">{product.category}</span>
            <h1>{product.title}</h1>
            <p className="detailDescription">{product.description}</p>
            <p>
              <strong>Marca:</strong> {product.brand || "No disponible"}
            </p>
            <p>
              <strong>Valoración:</strong> {product.rating}
            </p>
            <p className="price">
              <strong>Precio:</strong> {product.price.toFixed(2)}€
            </p>
            <p>
              <strong>Stock:</strong>{" "}
              {product.stock <= 10
                ? `Quedan pocas unidades (${product.stock})`
                : `${product.stock} unidades disponibles`}
            </p>
            <p>
              <strong>Peso:</strong>{" "}
              {product.weight ? `${product.weight} g` : "No disponible"}
            </p>
            <p>
              <strong>Dimensiones:</strong>{" "}
              {product.dimensions
                ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
                : "No disponibles"}
            </p>
          </div>
        </div>
      </SectionContainer>
    </main>
  );
};

export default ProductDetailPage;