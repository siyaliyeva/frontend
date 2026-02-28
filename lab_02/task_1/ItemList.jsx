import React from 'react';

const ItemList = () => {
    const fruits = [
        { id: 1, name: 'Яблоко', color: 'Красное', price: 50},
        { id: 2, name: 'Апельсин', color: 'Оранжевый', price: 70},
        { id: 3, name: 'Вишная', color: 'Бордовая', price: 100},
        { id: 4, name: 'Банан', color: 'Желтый', price: 50},
    ];

    return (
        <div className = 'fruits-container'>
            <h3>Список фруктов</h3>

            <ul>
                {fruits.map(fruit => (
                    <li key = {fruit.id}>
                        {fruit.name} - {fruit.color}, {fruit.price}тг.
                    </li>
                ))};
            </ul>
        </div>
    );
};

export default ItemList;