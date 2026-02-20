import General from './components/General';
import Education from './components/Education';
import LineBreak from './components/LineBreak';
import { useState } from 'react';
import './styles/General.css';
import './styles/Education.css';
import './styles/Work.css';
import Work from './components/Work';

function App() {
	// edit and save states for each section
	const [isGeneralEditing, setIsGeneralEditing] =
		useState(true);
	const [isEducationEditing, setisEducationEditing] =
		useState(true);
	const [isWorkEditing, setisWorkEditing] = useState(true);

	return (
		<div className="App">
			<div className="resume-container">
				<General
					isEditing={isGeneralEditing}
					onToggle={() =>
						setIsGeneralEditing((prev) => !prev)
					}
				/>
				<LineBreak />
				<Education
					isEditing={isEducationEditing}
					onToggle={() =>
						setisEducationEditing((prev) => !prev)
					}
				/>
        <LineBreak />
				<Work
					isEditing={isWorkEditing}
					onToggle={() => setisWorkEditing((prev) => !prev)}
				/>
			</div>

		</div>
	);
}

export default App;
