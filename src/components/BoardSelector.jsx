import React, { useState } from 'react';
import './BoardSelector.css';

function BoardSelector({ onSelectBoard }) {
  const boards = [
    { id: 'cambridge-o-level', name: 'Cambridge O Levels', description: 'Cambridge Ordinary Level examinations' },
    { id: 'cambridge-igcse', name: 'Cambridge IGCSE', description: 'Cambridge International General Certificate of Secondary Education' },
    { id: 'cambridge-a-level', name: 'Cambridge A Levels', description: 'Cambridge Advanced Level examinations' },
    { id: 'sindh-board-ix', name: 'Sindh Board IX', description: 'Sindh Board Class 9 examinations' },
    { id: 'sindh-board-x', name: 'Sindh Board X', description: 'Sindh Board Class 10 examinations' },
    { id: 'sindh-board-xi', name: 'Sindh Board XI', description: 'Sindh Board Class 11 examinations' },
    { id: 'akueb-ix', name: 'AKUEB IX', description: 'Aga Khan University Examination Board Class 9' },
    { id: 'akueb-x', name: 'AKUEB X', description: 'Aga Khan University Examination Board Class 10' },
    { id: 'akueb-xi', name: 'AKUEB XI', description: 'Aga Khan University Examination Board Class 11' },
    { id: 'akueb-xii', name: 'AKUEB XII', description: 'Aga Khan University Examination Board Class 12' }
  ];

  const [selectedBoardId, setSelectedBoardId] = useState('');
  const selectedBoard = boards.find((board) => board.id === selectedBoardId) || null;

  return (
    <div className="board-selector-container">
      <div className="board-selector-header">
        <h1>Excellence Tuition LMS</h1>
        <p>By Adeel Kapasi</p>
        <h2>Select Your Board</h2>
        <p className="subtitle">Choose your examination board to continue</p>
      </div>

      <div className="board-dropdown-container">
        <label htmlFor="board-selection" className="board-dropdown-label">
          Board
        </label>
        <select
          id="board-selection"
          name="board-selection"
          className="board-dropdown"
          value={selectedBoardId}
          onChange={(event) => setSelectedBoardId(event.target.value)}
        >
          <option value="">Select your board...</option>
          {boards.map((board) => (
            <option key={board.id} value={board.id}>
              {board.name}
            </option>
          ))}
        </select>

        <div className="board-description-card">
          {selectedBoard ? (
            <>
              <h3>{selectedBoard.name}</h3>
              <p>{selectedBoard.description}</p>
            </>
          ) : (
            <p>Select a board to view details.</p>
          )}
        </div>

        <button
          className="btn btn-primary board-continue-btn"
          disabled={!selectedBoard}
          onClick={() => {
            if (selectedBoard) {
              onSelectBoard(selectedBoard);
            }
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default BoardSelector;

