import { Fragment, useState } from 'react';

function Work({ isEditing, onToggle }) {
	// have a workList which contains workItems
	// in Editing mode
	// sort through the itemList and create form with values input in their order
	// when add button is added, create a new form
	// when switching to Save mode
	//Will add the updated info to workList
	//sort through the workList and display each item

	const [workList, setWorkList] = useState([]);

	function handleChangeItem(id, valueType, newValue) {
		let newList = workList.slice();
		newList = newList.map((item) => {
			if (item.id !== id) return item;
			return {
				...item,
				[valueType]: newValue,
			};
		});
		setWorkList(newList);
	}
	function handleDeleteItem(id) {
		let newList = workList.slice();
		newList = workList.filter((item) => item.id !== id);
		setWorkList(newList);
	}

	function handleNewItem() {
		setWorkList((prevState) => [
			...prevState,
			{
				startDate: '',
				endDate: '',
				name: '',
				title: '',
				description: '',
				id: crypto.randomUUID(),
			},
		]);
	}

	const workListForm = workList.map((workItem) => {
		return (
			<Fragment key={workItem.id}>
				<div className="workItemForm">
					<form>
						<input
							type="month"
							value={workItem.startDate}
							onChange={(e) =>
								handleChangeItem(
									workItem.id,
									'startDate',
									e.target.value,
								)
							}
						></input>

						<input
							type="month"
							value={workItem.endDate}
							onChange={(e) =>
								handleChangeItem(
									workItem.id,
									'endDate',
									e.target.value,
								)
							}
						></input>
						<input
							value={workItem.name}
							onChange={(e) =>
								handleChangeItem(
									workItem.id,
									'name',
									e.target.value,
								)
							}
						></input>
						<input
							value={workItem.title}
							onChange={(e) =>
								handleChangeItem(
									workItem.id,
									'title',
									e.target.value,
								)
							}
						></input>

						<textarea
							value={workItem.description}
							onChange={(e) =>
								handleChangeItem(
									workItem.id,
									'description',
									e.target.value,
								)
							}
						></textarea>
					</form>
					<button
						onClick={() => handleDeleteItem(workItem.id)}
					>
						X
					</button>
				</div>
			</Fragment>
		);
	});

	const workListDisplay = workList.map((workItem) => {
		const allFilled =
			workItem.startDate !== '' &&
			workItem.name !== '' &&
			workItem.title !== '' &&
			workItem.description !== '';

		return allFilled ? (
			<Fragment key={workItem.id}>
				<div className="display">
					<div className='top'>
						<div className='companyName'> {workItem.name}</div>
						<div>
							({workItem.startDate} - {workItem.endDate === '' ? 'Current':workItem.endDate})
						</div>
					</div>
                    <div className='companyTitle'>{workItem.title}</div>
                    <div className='companyDesc'>{workItem.description}</div>
				</div>
			</Fragment>
		) : (
			<div key={workItem.id} className="display">
				Please fill in the all of the content
			</div>
		);
	});

	return isEditing ? (
		<div className="Work">
			<div className="section-title">
				<h3>Work</h3>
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
				<div>Company</div>
				<div>Position</div>
				<div>Job description</div>
			</div>
			{workListForm}
			<button className="saveBtn" onClick={onToggle}>
				Save
			</button>
		</div>
	) : (
		<div className="Work">
			<div className="section-title">
				<h3>Work</h3>
			</div>
			{workListDisplay}
			<button className="editBtn" onClick={onToggle}>
				Edit
			</button>
		</div>
	);
}

export default Work;
