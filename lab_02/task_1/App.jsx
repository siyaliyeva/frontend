import FragmentLayout from './FragmentLayout';
import './App.css'
import ItemList from './ItemList';
import CombinedView from './CombinedView';

function App() {
  return (
    <div className = 'App'>
        <h1>LAB 02 </h1>

        <section className = 'task'>
          <h2>Fragment Only Layout</h2>
          <FragmentLayout/>
        </section>
        <hr/>

        <section className = 'task'>
          <h2>Mapping Array to List</h2>
          <ItemList/>
        </section>

        <section className = 'task'>
          <h2>CombinedView </h2>
          <CombinedView/>
        </section>

    </div>
  );
};

export default App;
