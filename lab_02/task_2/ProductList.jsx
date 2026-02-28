import React from 'react';
import Card from './Card';

const ProductList = () => {

    const products = [
        { id: 1, name: 'Ноутбук', price: 75000, category: 'Электроника' },
        { id: 2, name: 'Мышь', price: 5000, category: 'Аксессуары' },
        { id: 3, name: 'Клавиатура', price: 15000, category: 'Аксессуары' },
        { id: 4, name: 'Монитор', price: 30000, category: 'Электроника' },
    ];


    return (
        <div className = 'product-list'>
            <h2>Наши товары</h2>
            <div className = 'product-grid'>
                {products.map(product => (
                    <Card 
                        key = {product.id}
                        title = {product.name}
                        className = 'product-card'
                    >
                        <p className = 'product-price'>Цена: {product.price}</p>
                        <p className = 'product-category'>категория: {product.category}</p>
                    </Card>
                ))};
            </div>
        </div>
    );
}; 


export default ProductList;