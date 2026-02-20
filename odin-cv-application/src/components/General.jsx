import { useState } from 'react';

function General({ isEditing, onToggle }) {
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

	return isEditing ? (
		<div className="General">
			<div className="form">
				<h4></h4>
				<label>
					Name:
					<input
						className="name"
						value={name}
						onChange={handleNameChange}
						placeholder="Full Name"
						autoComplete="off"
					/>
				</label>

				<label>
					Email:
					<input
						className="email"
						value={email}
						onChange={handleEmailChange}
						placeholder="email@example.com"
						autoComplete="new-password"
					/>
				</label>

				<label>
					Phone Number:
					<input
						className="number"
						value={number}
						type="tel"
						onChange={handleNumberChange}
						placeholder="1234567890"
						autoComplete="off"
					/>
				</label>

				<button className="submitBtn" onClick={onToggle}>
					Submit
				</button>
			</div>
		</div>
	) : (
		<div className="General">
			<div className="display">
				<h1>{name}</h1>
				<h4>{email}</h4>
				<h4>{number}</h4>
				<button className="editBtn" onClick={onToggle}>
					Edit
				</button>
			</div>
		</div>
	);
}

export default General;
