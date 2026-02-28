import ProfileCard from './ProfileCard';
import './App.css'
import Greeting from './Greeting';

function App() {
  return (
    <div style = {{ display: 'flex', alignItems: 'center', minHeight: '200px', backgroundColor: '#000000', gap: '30px', padding: '20px'}}>
      <Greeting />
      <ProfileCard />
    </div>
  )
}

export default App;