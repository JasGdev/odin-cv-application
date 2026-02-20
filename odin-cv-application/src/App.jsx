import General from './components/General';
import Education from './components/Education';
import LineBreak from './components/LineBreak';
import { useState } from 'react';
import './styles/General.css'

function App() {
  // edit and submit states for each section
  const [isGeneralEditing, setIsGeneralEditing] = useState(true);
  

	return (
		<div className='App'>
			<div className="resume-container">
				<General 
        isEditing={isGeneralEditing} 
        onToggle={() => setIsGeneralEditing((prev) => !prev)}
        />
				<LineBreak/>

			</div>

			<button className='exportButton'>Export</button>
		</div>
	);
}

export default App;
