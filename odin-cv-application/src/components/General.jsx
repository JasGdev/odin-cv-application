import Section from './Section.jsx';
import '../styles/General.css';
import { useState } from 'react';

function General() {
	const [name, setName] = useState('');
	function handleNameChange(e) {
		setName(e.target.value);
	}

	const [email, setEmail] = useState('');
	function handleEmailChange(e) {
		setEmail(e.target.value);
	}

	const [number, setNumber] = useState('');
	function handleNumberChange(e) {
		setNumber(e.target.value);
	}

	return (
		<div>
			<input
				className="name"
				value={name}
				onChange={handleNameChange}
				placeholder="Full Name"
			/>
			<input
				className="email"
				value={email}
				onChange={handleEmailChange}
				placeholder="email@example.com"
			/>
			<input
				className="number"
				value={number}
                type='tel'
				onChange={handleNumberChange}
				placeholder="1234567890"
			/>
		</div>
	);
}

export default General;
