import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './EnglishWelcome.css';

function EnglishWelcome({ onStartReading, passages: propPassages }) {
  const [mode, setMode] = useState('practice');
  const [questionStyle, setQuestionStyle] = useState('step-by-step');
  const [passages, setPassages] = useState([]);
  const [selectedPassage, setSelectedPassage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPassages();
  }, []);

  const loadPassages = async () => {
    try {
      setLoading(true);
      
      // Try to load from Supabase first (if database mode)
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Get passages for English 1123 (subject code 1123, paper 1)
        const { data: subjects } = await supabase
          .from('subjects')
          .select('id')
          .eq('subject_code', '1123')
          .single();

        if (subjects) {
          const { data: papers } = await supabase
            .from('papers')
            .select('id')
            .eq('subject_id', subjects.id)
            .eq('paper_number', 1)
            .single();

          if (papers) {
            const { data: dbPassages, error } = await supabase
              .from('passages')
              .select('*')
              .eq('paper_id', papers.id)
              .eq('active', true)
              .order('created_at');

            if (!error && dbPassages && dbPassages.length > 0) {
              setPassages(dbPassages.map(p => ({
                id: p.id,
                title: p.title,
                content: p.content,
                questions: p.questions || []
              })));
              setLoading(false);
              return;
            }
          }
        }
      }

      // Fallback: Load from local JSON if available
      try {
        const response = await fetch('/passages-database.json');
        if (response.ok) {
          const data = await response.json();
          if (data.passages && data.passages.length > 0) {
            setPassages(data.passages);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.log('Local passages not available');
      }

      // Default passages if nothing loaded
      setPassages([
        { id: 1, title: 'Text A: The World\'s Oldest Swim', content: 'Loading...' },
        { id: 2, title: 'Text A: The Otter', content: 'Loading...' },
        { id: 3, title: 'Passage 2: Pedro', content: 'Loading...' }
      ]);
    } catch (error) {
      console.error('Error loading passages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    if (selectedPassage || passages.length > 0) {
      const passage = selectedPassage || passages[0];
      
      // Load full passage content if needed
      fetch(`/passages-database.json`)
        .then(res => res.json())
        .then(data => {
          const fullPassage = data.passages?.find(p => p.id === passage.id) || passage;
          onStartReading({
            passage: fullPassage,
            mode,
            questionStyle
          });
        })
        .catch(() => {
          // Fallback if JSON load fails
          onStartReading({
            passage,
            mode,
            questionStyle
          });
        });
    }
  };

  if (loading) {
    return (
      <div className="english-welcome">
        <div className="loading">Loading passages...</div>
      </div>
    );
  }

  return (
    <div className="english-welcome">
      <div className="welcome-content">
        <h2>Welcome to 1123 Preparation</h2>
        <p>Improve your reading comprehension with engaging texts and challenging questions.</p>
        
        <div className="mode-selection">
          <h3>Choose Your Mode:</h3>
          <div className="mode-buttons">
            <button 
              className={`mode-btn ${mode === 'practice' ? 'active' : ''}`}
              onClick={() => setMode('practice')}
            >
              <h4>Practice Mode</h4>
              <p>Take your time, get feedback, and learn</p>
            </button>
            <button 
              className={`mode-btn ${mode === 'test' ? 'active' : ''}`}
              onClick={() => setMode('test')}
            >
              <h4>Test Mode</h4>
              <p>Timed questions with final scoring</p>
            </button>
          </div>
        </div>

        {passages.length > 1 && (
          <div className="text-selection">
            <h3>Select a Reading:</h3>
            <div className="text-list">
              {passages.map(passage => (
                <div
                  key={passage.id}
                  className={`text-card ${selectedPassage?.id === passage.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPassage(passage)}
                >
                  <h4>{passage.title}</h4>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="question-style">
          <h3>Question Style:</h3>
          <div className="style-options">
            <label>
              <input 
                type="radio" 
                name="question-style" 
                value="step-by-step"
                checked={questionStyle === 'step-by-step'}
                onChange={(e) => setQuestionStyle(e.target.value)}
              />
              <span>Step by Step (one question at a time)</span>
            </label>
            <label>
              <input 
                type="radio" 
                name="question-style" 
                value="all-at-once"
                checked={questionStyle === 'all-at-once'}
                onChange={(e) => setQuestionStyle(e.target.value)}
              />
              <span>All Questions Together</span>
            </label>
          </div>
        </div>

        <button 
          className="start-btn" 
          onClick={handleStart}
          disabled={passages.length === 0}
        >
          Start Reading
        </button>
      </div>
    </div>
  );
}

export default EnglishWelcome;
