import React from 'react';

const CombinedView = () => {

    const items = [
        { id: 1, name: 'Яблоко'},
        { id: 2, name: 'Апельсин'},
        { id: 3, name: 'Вишная'},
        { id: 4, name: 'Банан'},
    ];

    return (
        <> 
            <h2>Список соих продуктов</h2>

            <ul>
                {items.map(item => (
                    <li key = {item.id}>{item.name}</li>
                ))}
            </ul>

            <p>Всего товаров: {item.length} </p>
        </>
    );
};

export default CombinedView;