import React from "react";
import { useProducts } from "../hooks/useProducts";
import './style/HomePage.scss';
import ProductCard from "../components/ProductCard";


const HomePage = () => {
    const { products, loading, error } = useProducts();


    if (loading) return <div className="loader">Loading Products...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <main className="home-page">
            <header className="home-page__header">
                <h1>Store Inventory</h1>
            </header>

            <section className="product-container">
                {products.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </section>
        </main>
    );
}

export default HomePage;