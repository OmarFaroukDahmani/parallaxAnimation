import NestedParallax from './components/NestedParallax';
import './styles/App.css'; 

const myLayers = [
  {
    backgroundColor: '#111111',
    content: <h1 className="parallax-text">Parallax</h1>,
  },
  {
    backgroundColor: '#4a2c40',
    content: (
      <div className="middle-content">
        <h1>The Second Layer</h1>
      </div>
    ),
  },
    {
    backgroundColor: '#254e58',
    content: (
      <div className="middle-content">
        <h1>A Third Layer</h1>
      </div>
    ),
  },
  {
    backgroundColor: '#ffffff', 
    content: (
      <div className="custom-content">
        <h2>The Final Reveal</h2>
      </div>
    ),
  },
];


function App() {
  return (
    <>
      
      <NestedParallax 
        layers={myLayers} 
        totalAnimationDistance={3100} 
        // NEW: A multiplier of 3 means you only need to scroll 1000px 
        // to see the full 3000px animation.
        scrollMultiplier={3}      
      />

    </>
  );
}

export default App;