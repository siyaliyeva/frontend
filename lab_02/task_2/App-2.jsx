import React from 'react';
import Card from './Card';
import ProductList from './ProductList';
import Section from './Section'
import './App.css'

function App() {
  return (
    <div className = "App">
      <h1>LAB - 2.2 </h1>

      <Section title = ' Rec/usable Card Component'>
        <div style = {{display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
          <Card title = 'Bonus'>
            <p>Спасибо за регистрацию! Вы получили 500 бонусов.</p>
            <button>Активировать</button>
          </Card>

          <Card title = 'Special' className = 'special-card'>
            <p>Только сегодня - скидка в 20% на весь асортимент магазина. </p>
            <p>Промокод - HAPPYSPRING26</p>
          </Card>
        </div>
      </Section>

      <Section title = 'Product List with Section'>
        <ProductList/>
      </Section>

      <Section>
        <p>
          Всего продуктов в каталоге: {product.length}
        </p>
      </Section>
    </div> 
  );
};

export default App;
