import React from 'react';
import './PaperSelector.css';

function PaperSelector({ papers, onSelectPaper }) {
    const [selectedPaper, setSelectedPaper] = React.useState('');

    const handleGenerate = () => {
        if (selectedPaper) {
            onSelectPaper(selectedPaper);
        }
    };

    return (
        <div className="paper-selector">
            <h1 className="page-title">📚 Past Paper Selection Page</h1>
            <div className="paper-selection-form">
                <label htmlFor="paper-dropdown">Select Paper</label>
                <select 
                    id="paper-dropdown"
                    name="paper"
                    autoComplete="off"
                    className="paper-dropdown"
                    value={selectedPaper}
                    onChange={(e) => setSelectedPaper(e.target.value)}
                >
                    <option value="">Select a paper...</option>
                    {papers.map(paper => (
                        <option key={paper.id} value={paper.id}>
                            {paper.title} ({paper.year} {paper.session})
                        </option>
                    ))}
                </select>
                <button 
                    className="btn btn-primary" 
                    disabled={!selectedPaper}
                    onClick={handleGenerate}
                >
                    Generate Paper
                </button>
            </div>
        </div>
    );
}

export default PaperSelector;

