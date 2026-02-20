import { Fragment, useState } from 'react';

function Education({ isEditing, onToggle }) {
	// have a educationList which contains educationItems
	// in Editing mode
	// sort through the itemList and create form with values input in their order
	// when add button is added, create a new form
	// when switching to Save mode
	//Will add the updated info to educationList
	//sort through the educationList and display each item

	const [educationList, setEducationList] = useState([]);

	function handleChangeItem(id, valueType, newValue) {
		let newList = educationList.slice();
		newList = newList.map((item) => {
			if (item.id !== id) return item;
			return {
				...item,
				[valueType]: newValue,
			};
		});
		setEducationList(newList);
	}
	function handleDeleteItem(id) {
		let newList = educationList.slice();
		newList = educationList.filter(
			(item) => item.id !== id,
		);
		setEducationList(newList);
	}
	function handleNewItem() {
		setEducationList((prevState) => [
			...prevState,
			{
				startDate: '',
				endDate: '',
				name: '',
				level: '',
				id: crypto.randomUUID(),
			},
		]);
	}

	const educationListForm = educationList.map(
		(educationItem) => {
			return (
				<Fragment key={educationItem.id}>
					<div className="educationItemForm">
						<form>
							<input
								type="month"
                                
								value={educationItem.startDate}
								onChange={(e) =>
									handleChangeItem(
										educationItem.id,
										'startDate',
										e.target.value,
									)
								}
							></input>

							<input
								type="month"
								value={educationItem.endDate}
								onChange={(e) =>
									handleChangeItem(
										educationItem.id,
										'endDate',
										e.target.value,
									)
								}
							></input>
							<input
								value={educationItem.name}
								onChange={(e) =>
									handleChangeItem(
										educationItem.id,
										'name',
										e.target.value,
									)
								}
							></input>
							<input
								value={educationItem.level}
								onChange={(e) =>
									handleChangeItem(
										educationItem.id,
										'level',
										e.target.value,
									)
								}
							></input>
						</form>
						<button
							onClick={() =>
								handleDeleteItem(educationItem.id)
							}
						>
							X
						</button>
					</div>
				</Fragment>
			);
		},
	);

	const educationListDisplay = educationList.map(
		(educationItem) => {
			const allFilled =
				(educationItem.startDate !== '' &&
				educationItem.endDate !== '' &&
				educationItem.name !== '' &&
				educationItem.level !== '');




			return allFilled? (<Fragment key={educationItem.id}>
				<div className="display">
					<p>
						{' '}
						{educationItem.name} — {educationItem.level} (
						{educationItem.startDate} -{' '}
						{educationItem.endDate})
					</p>
				</div>
			</Fragment>) : (<div key={educationItem.id} className="display">Please fill in the all of the content</div>)

			
		},
	);

	return isEditing ? (
		<div className="Education">
			<div className="section-title">
				<h3>Education</h3>
				<button
					className="addButton"
					onClick={handleNewItem}
				>
					+
				</button>
			</div>
			<div className="legend">
				<div>Start Date</div>
				<div>End Date</div>
				<div>Name</div>
				<div>Level of degree</div>
			</div>
			{educationListForm}
			<button className="saveBtn" onClick={onToggle}>
				Save
			</button>
		</div>
	) : (
		<div className="Education">
			<div className="section-title">
				<h3>Education</h3>
			</div>
			{educationListDisplay}
			<button className="editBtn" onClick={onToggle}>
				Edit
			</button>
		</div>
	);
}

export default Education;
