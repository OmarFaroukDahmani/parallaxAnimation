import Parallax from './components/Parallax';
import './styles/App.css';

function App() {
  return (
    <>

      <Parallax curtainText="Parallax" animationDistance={800}>
        <div className="custom-content">
          <h2>This is the First Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Infinty">
        <div className="custom-content">
          <h2>This is the Second Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Again">
        <div className="custom-content">
          <h2>This is the Third Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Again">
        <div className="custom-content">
          <h2>This is the Fourth Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Again">
        <div className="custom-content">
          <h2>This is the Fourth Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Again">
        <div className="custom-content">
          <h2>This is the Fourth Section</h2>
        </div>
      </Parallax>

      <Parallax curtainText="Again">
        <div className="custom-content">
          <h2>This is the Fourth Section</h2>
        </div>
      </Parallax>

    </>
  );
}

export default App;