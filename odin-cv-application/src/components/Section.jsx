import '../styles/Section.css';

function Section({ title, content }) {
	return (
		<div className="section-container">
			<h3 className="section-title">{title}</h3>
			<div className="section-content">{content}</div>
		</div>
	);
}

export default Section;
