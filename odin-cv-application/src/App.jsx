import Section from './components/Section';
import General from './components/General';
import './styles/App.css';

function App() {
	return (
		<>
			<div className="container">
				<div className="section">
					<General />
				</div>
				<div className="line-break"></div>
				<div className="section">
					<Section
						title="Education"
						content={'placeholder'}
					/>
				</div>
				<div className="line-break"></div>
				<div className="section">
					<Section title="Work" content={'placeholder'} />
				</div>
				<div className="line-break"></div>
				<div className="section">
					<Section title="Skills" content={'placeholder'} />
				</div>
				<div className="line-break"></div>

				<Section
					title="Languages"
					content={'placeholder'}
				/>
			</div>

			<button type='button'>Export</button>
		</>
	);
}

export default App;
