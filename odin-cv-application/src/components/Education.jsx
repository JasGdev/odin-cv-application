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
        let newList = educationList.slice()
        newList = newList.map((item) => {
            if (item.id !== id) return item
            return {
                ...item, [valueType]: newValue,
            }     
        })
        setEducationList(newList);
    }

	const educationListForm = educationList.map(
		(educationItem) => {
			return (
				<Fragment key={educationItem.id}>
					<div>
						<form>
							<input
								type="month"
								value={educationItem.startDate}
								onChange={(e) =>
									(handleChangeItem(educationItem.id, 'startDate', e.target.value))}
							></input>

							<input
								type="month"
								value={educationItem.endDate}
								onChange={(e) =>
									(handleChangeItem(educationItem.id, 'endDate', e.target.value))
								}
							></input>
							<input
								value={educationItem.name}
								onChange={(e) =>
									(handleChangeItem(educationItem.id, 'name', e.target.value))
								}
							></input>
							<input
								value={educationItem.level}
								onChange={(e) =>
									(handleChangeItem(educationItem.id, 'level', e.target.value))
								}
							></input>
						</form>
						<button>X</button>
					</div>
				</Fragment>
			);
		},
	);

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
			<button className="editBtn" onClick={onToggle}>
				Edit
			</button>
		</div>
	);
}

export default Education;
