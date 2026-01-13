import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import PDFProcessor from './utils/PDFProcessor';
import PhysicsPDFProcessor from './utils/PhysicsPDFProcessor';
import Economics2281Processor from './utils/Economics2281Processor';
import Account7707Processor from './utils/Account7707Processor';
import AddMaths4037Processor from './utils/AddMaths4037Processor';
import Biology5090Processor from './utils/Biology5090Processor';
import Accounting0452Processor from './utils/Accounting0452Processor';
import Biology0610Processor from './utils/Biology0610Processor';
import Economics0455Processor from './utils/Economics0455Processor';
import Physics0625Processor from './utils/Physics0625Processor';
import Computer2210Processor from './utils/Computer2210Processor';
import Computer0478Processor from './utils/Computer0478Processor';
import SubjectSelector from './components/SubjectSelector';
import BoardSelector from './components/BoardSelector';
import PaperSelector from './components/PaperSelector';
import PhysicsPaperTypeSelector from './components/PhysicsPaperTypeSelector';
import ChemistryPaperTypeSelector from './components/ChemistryPaperTypeSelector';
import TopicalPaperSelector from './components/TopicalPaperSelector';
import PaperReview from './components/PaperReview';
import Results from './components/Results';
import TopicalPaperProcessor from './utils/TopicalPaperProcessor';
import Login from './components/Login';
import Signup from './components/Signup';
import ResetPassword from './components/ResetPassword';
import EnglishWelcome from './components/EnglishWelcome';
import EnglishReading from './components/EnglishReading';
import EnglishResults from './components/EnglishResults';
import EnglishMarking from './utils/EnglishMarking';
import { useAuth } from './contexts/AuthContext';
import { saveMCQAttempt, saveEnglishAttempt } from './utils/saveAttempt';
import { initSessionTracking, updateSessionTime, saveSessionTimeToDatabase } from './utils/sessionTracker';
import { initInactivityTracking, clearInactivityTracking } from './utils/inactivityTracker';
import { supabase } from './utils/supabase';
import { getBoardPreference, saveBoardPreference, clearBoardPreference } from './utils/sessionPreferences';
import DateTimeDisplay from './components/DateTimeDisplay';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import StudentTestList from './components/StudentTestList';
import TestTaking from './components/TestTaking';
import TestResults from './components/TestResults';
import { getStudentTestAttempts } from './utils/testSystem';
import SelectionWrapper from './components/SelectionWrapper';
import PlaceholderView from './components/PlaceholderView';
import { toast } from './utils/toastManager';
import './components/SelectionWrapper.css';
import './components/PlaceholderView.css';


function App() {
  const { isAuthenticated, loading, userRole, userName, logout } = useAuth();
  const hasInitializedRef = useRef(false);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [pdfProcessor] = useState(() => new PDFProcessor());
  const [physicsPDFProcessor] = useState(() => new PhysicsPDFProcessor());
  const [economics2281Processor] = useState(() => new Economics2281Processor());
  const [account7707Processor] = useState(() => new Account7707Processor());
  const [addMaths4037Processor] = useState(() => new AddMaths4037Processor());
  const [biology5090Processor] = useState(() => new Biology5090Processor());
  const [accounting0452Processor] = useState(() => new Accounting0452Processor());
  const [biology0610Processor] = useState(() => new Biology0610Processor());
  const [economics0455Processor] = useState(() => new Economics0455Processor());
  const [physics0625Processor] = useState(() => new Physics0625Processor());
  const [computer2210Processor] = useState(() => new Computer2210Processor());
  const [computer0478Processor] = useState(() => new Computer0478Processor());
  const [topicalPaperProcessor] = useState(() => new TopicalPaperProcessor());
  const [papers, setPapers] = useState([]);
  const [topicalPapers, setTopicalPapers] = useState([]);
  const [topicalLoading, setTopicalLoading] = useState(false);
  const [selectedPaperType, setSelectedPaperType] = useState(null); // For subjects with Paper 1/2: 1 or 2, or for Chemistry: 'p1-past', 'p1-topical', 'p2-past', 'p2-topical', 'p4-past', 'p4-topical'
  const [currentView, setCurrentView] = useState('board'); // 'board', 'subjects', 'selector', 'physics-paper-type', 'chemistry-paper-type', 'topical-selector', 'review', 'results', 'english-welcome', 'english-reading', 'english-results', 'topical-placeholder', 'student-tests', 'test-taking', 'test-results'
  const [authView, setAuthView] = useState('login'); // 'login' or 'signup'
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [selectedAttemptId, setSelectedAttemptId] = useState(null);
  const [currentPaper, setCurrentPaper] = useState(null);
  const [paperData, setPaperData] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [englishPassageData, setEnglishPassageData] = useState(null);
  const [englishResults, setEnglishResults] = useState(null);
  const [englishMarking] = useState(() => new EnglishMarking());
  const [paperStartTime, setPaperStartTime] = useState(null); // Track when paper was started
  const [englishStartTime, setEnglishStartTime] = useState(null); // Track when English reading was started

  useEffect(() => {
    // Load available papers
    const availablePapers = pdfProcessor.getAvailablePapers();
    setPapers(availablePapers);
    
    // Initialize toast notification system
    if (typeof window !== 'undefined') {
      import('./utils/toastManager').then(({ initToastContainer }) => {
        initToastContainer();
      });
    }
  }, [pdfProcessor]);

  // Reset to board selection when user logs in
  useEffect(() => {
    if (!loading && isAuthenticated) {
      if (hasInitializedRef.current) {
        return;
      }
      // For students, start with board selection; for teachers/admins, go to subjects
      if (userRole === 'student' || !userRole) {
        const savedBoard = getBoardPreference();
        if (savedBoard) {
          setSelectedBoard(savedBoard);
          setCurrentView('subjects');
        } else {
          setCurrentView('board');
          setSelectedBoard(null);
        }
      } else {
        setCurrentView('subjects');
      }
      setSelectedSubject(null);
      setCurrentPaper(null);
      setPaperData(null);
      setUserAnswers({});
      setResults(null);
      setEnglishPassageData(null);
      setEnglishResults(null);
      
      // Initialize session tracking when user logs in
      initSessionTracking(supabase);
      
      // Initialize inactivity tracking (extend timeout to 10 minutes)
      initInactivityTracking(() => {
        // Auto-logout callback
        console.log('Auto-logging out due to inactivity');
        logout();
      }, 10);
      hasInitializedRef.current = true;
    } else {
      // Clear inactivity tracking when logged out
      clearInactivityTracking();
      hasInitializedRef.current = false;
    }
  }, [isAuthenticated, loading, logout]);

  // Update session time periodically when user is logged in
  useEffect(() => {
    if (!isAuthenticated || loading) return;

    // Update localStorage every 30 seconds
    const updateInterval = setInterval(() => {
      updateSessionTime();
    }, 30000); // Update every 30 seconds

    // Save to database every 1 minute
    const saveInterval = setInterval(() => {
      updateSessionTime(); // Update localStorage first
      saveSessionTimeToDatabase(supabase).catch(err => {
        console.warn('Periodic session save failed:', err);
      });
    }, 60000); // Save to database every 1 minute

    // Save session time on page unload
    const handleBeforeUnload = () => {
      updateSessionTime();
      saveSessionTimeToDatabase(supabase);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(updateInterval);
      clearInterval(saveInterval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isAuthenticated, loading]);

  // Map of subject codes to their processors
  const getProcessorForSubject = (subjectCode) => {
    const processorMap = {
      '5070': pdfProcessor,
      '0620': pdfProcessor, // Also accepted for backward compatibility
      '5054': physicsPDFProcessor,
      '2281': economics2281Processor,
      '7707': account7707Processor,
      '4037': addMaths4037Processor,
      '5090': biology5090Processor,
      '0452': accounting0452Processor,
      '0610': biology0610Processor,
      '0455': economics0455Processor,
      '0625': physics0625Processor,
      '2210': computer2210Processor,
      '0478': computer0478Processor
    };
    return processorMap[subjectCode];
  };

  // Subjects that use Paper 1/2 selector (not Chemistry or English)
  const needsPaperTypeSelector = (subjectCode) => {
    return ['5054', '2281', '7707', '4037', '5090', '0452', '0610', '0455', '0625', '2210', '0478'].includes(subjectCode);
  };

  const loadTopicalIndex = async (subjectCode, paperTypeCode = 'p1') => {
    setTopicalLoading(true);
    try {
      const availableTopicalPapers = await topicalPaperProcessor.getAvailablePapers(subjectCode, paperTypeCode);
      setTopicalPapers(availableTopicalPapers || []);
      setCurrentView('topical-selector');
    } catch (error) {
      console.error('Error loading topical papers:', error);
      setTopicalPapers([]);
      setCurrentView('topical-placeholder');
    } finally {
      setTopicalLoading(false);
    }
  };

  const handleSelectBoard = (board) => {
    setSelectedBoard(board);
    saveBoardPreference(board);
    setCurrentView('subjects');
  };

  const handleBackToBoard = (shouldClearPreference = false) => {
    if (shouldClearPreference) {
      clearBoardPreference();
      setSelectedBoard(null);
    }
    setSelectedSubject(null);
    setCurrentView('board');
  };

  const handleSelectSubject = async (subject) => {
    setSelectedSubject(subject);
    const subjectCode = subject.subject_code;
    
    // Chemistry (5070/0620) - NEW: show paper type selector first
    // OLD CODE (commented for easy revert):
    // if (subjectCode === '0620' || subjectCode === '5070') {
    //   const availablePapers = pdfProcessor.getAvailablePapers();
    //   setPapers(availablePapers);
    //   setCurrentView('selector');
    // }
    if (subjectCode === '0620' || subjectCode === '5070') {
      setCurrentView('chemistry-paper-type');
      setSelectedPaperType(null);
      setPapers([]);
    } 
    // English 1123 - special welcome screen
    else if (subjectCode === '1123') {
      setCurrentView('english-welcome');
      setEnglishPassageData(null);
      setEnglishResults(null);
    } 
    else if (subjectCode === '402') {
      setSelectedPaperType('p1-topical');
      await loadTopicalIndex(subjectCode, 'p1');
      return;
    }
    // Sindh Board X Physics (topical)
    else if (subjectCode === 'SBPX-501') {
      setSelectedPaperType('p1-topical');
      await loadTopicalIndex(subjectCode, 'p1');
      return;
    }
    // Pakistan Studies 2059 - topical theory questions
    else if (subjectCode === '2059') {
      setSelectedPaperType('p1-topical');
      await loadTopicalIndex(subjectCode, 'p1');
      return;
    }
    // All other subjects with Paper 1/2 structure
    else if (needsPaperTypeSelector(subjectCode)) {
      setCurrentView('physics-paper-type');
      setSelectedPaperType(null);
      setPapers([]);
    } 
    else {
      toast.info(`Subject ${subjectCode} - ${subject.subject_name} selected. This would navigate to the ${subject.subject_name} page.`);
    }
  };

  const resetPaperState = () => {
    setCurrentPaper(null);
    setPaperData(null);
    setUserAnswers({});
    setResults(null);
    setTopicalPapers([]);
    setTopicalLoading(false);
    setSelectedPaperType(null);
    setPapers([]);
    setPaperStartTime(null);
    setEnglishPassageData(null);
    setEnglishResults(null);
    setEnglishStartTime(null);
  };

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout();
    }
  };

  const handleGoHome = () => {
    resetPaperState();
    if (userRole === 'student' || !userRole) {
      setSelectedSubject(null);
      setCurrentView('subjects');
    } else {
      setSelectedSubject(null);
      setCurrentView('subjects');
    }
  };

  const handleBackToSubjects = () => {
    // If we have a selected board, go back to subjects (not board)
    // Otherwise, go back to board selection for students
    if (selectedBoard) {
      setCurrentView('subjects');
    } else if (userRole === 'student' || !userRole) {
      setCurrentView('board');
    } else {
      setCurrentView('subjects');
    }
    setSelectedSubject(null);
    resetPaperState();
  };

  const handleTopicalBack = () => {
    setTopicalPapers([]);
    setTopicalLoading(false);
    if (selectedSubject?.subject_code === '0620' || selectedSubject?.subject_code === '5070') {
      setCurrentView('chemistry-paper-type');
    } else {
      setCurrentView('subjects');
    }
  };

  const handleSelectPaper = async (paperId) => {
    try {
      // Determine which processor to use based on selected subject
      const subjectCode = selectedSubject?.subject_code;
      const processor = getProcessorForSubject(subjectCode) || pdfProcessor;
      
      const data = await processor.loadPaperData(paperId);
      const paper = papers.find(p => p.id === paperId);
      
      // Reset state and set new paper
      resetPaperState();
      setCurrentPaper(paper);
      setPaperData(data);
      setUserAnswers({});
      setPaperStartTime(new Date().toISOString()); // Record start time
      setCurrentView('review');
    } catch (error) {
      console.error('Error loading paper:', error);
      toast.error('Error loading paper. Please try again.');
    }
  };

  const handleSelectPhysicsPaperType = (paperType) => {
    setSelectedPaperType(paperType);
    // Get papers for selected paper type (1 or 2) using the correct processor
    const subjectCode = selectedSubject?.subject_code;
    const processor = getProcessorForSubject(subjectCode);
    
    if (processor) {
      const availablePapers = processor.getAvailablePapers(paperType);
      setPapers(availablePapers);
      setCurrentView('selector');
    }
  };

  const handleSelectChemistryPaperType = async (paperType) => {
    setSelectedPaperType(paperType);
    
    // Check if it's a topical paper or past paper
    if (paperType.includes('topical')) {
      const paperTypeCode = paperType.replace('topical', '').replace('-', ''); // 'p1', 'p2', 'p4'
      const subjectCode = selectedSubject?.subject_code || '5070'; // Default to 5070 for Chemistry
      await loadTopicalIndex(subjectCode, paperTypeCode || 'p1');
    } else {
      // Past papers - load available papers
      // Paper type format: 'p1-past', 'p2-past', 'p4-past'
      const paperNumber = paperType.split('-')[0]; // 'p1', 'p2', 'p4'
      const paperNum = parseInt(paperNumber.replace('p', '')); // 1, 2, or 4
      
      // For now, Paper 1 (MCQ) is the only one with papers available
      // Paper 2 and Paper 4 will need to be added later
      if (paperNum === 1) {
        const availablePapers = pdfProcessor.getAvailablePapers();
        setPapers(availablePapers);
        setCurrentView('selector');
      } else {
        // Paper 2 and Paper 4 - show placeholder for now
        setCurrentView('topical-placeholder');
      }
    }
  };

  const handleSelectTopicalPaper = async (paperId) => {
    try {
      // Load topical paper from JSON
      const topicalData = await topicalPaperProcessor.loadTopicalPaper(paperId);
      
      // Format for PaperReview component
      const formattedPaper = topicalPaperProcessor.formatTopicalPaperForReview(topicalData);
      
      // Reset state and set new paper
      resetPaperState();
      setCurrentPaper(paperId);
      setPaperData(formattedPaper);
      setUserAnswers({});
      setPaperStartTime(new Date().toISOString());
      setCurrentView('review');
    } catch (error) {
      console.error('Error loading topical paper:', error);
      toast.error('Failed to load topical paper. Please check if the JSON file exists.');
    }
  };

  const handleBackToPapers = () => {
    // Check if we came from topical papers or past papers
    if (selectedPaperType && typeof selectedPaperType === 'string' && selectedPaperType.includes('topical')) {
      setCurrentView('topical-selector');
    } else {
      setCurrentView('selector');
    }
    // Reset paper state but keep selectedPaperType and papers
    setCurrentPaper(null);
    setPaperData(null);
    setUserAnswers({});
    setResults(null);
    setPaperStartTime(null);
  };

  const handleSubmit = async () => {
    if (!paperData || !currentPaper || !selectedSubject) return;
    
    // Check if this is a topical paper (paperData has topic field or currentPaper is a string ID)
    const paperTypeString = typeof selectedPaperType === 'string' ? selectedPaperType : '';
    const isTopicalPaper = paperTypeString.includes('topical') || paperData.topic || (typeof currentPaper === 'string' && currentPaper.includes('topical'));
    
    // Determine which processor to use based on selected subject
    const subjectCode = selectedSubject.subject_code;
    const processor = getProcessorForSubject(subjectCode) || pdfProcessor;

    let processedResults;

    if (isTopicalPaper) {
      processedResults = topicalPaperProcessor.gradeTopicalPaper(userAnswers, paperData);
    } else {
      processedResults = processor.processAnswers(
        userAnswers,
        paperData.markingScheme
      );
    }
    
    // Calculate time taken in seconds
    const startTime = paperStartTime ? new Date(paperStartTime) : new Date();
    const endTime = new Date();
    const timeTaken = Math.round((endTime - startTime) / 1000); // Convert to seconds
    
    // Save attempt to database
    try {
      // Determine paper title and ID
      let paperId, paperTitle, paperNumber;
      
      if (isTopicalPaper) {
        // Topical paper - use paperData structure
        paperId = typeof currentPaper === 'string' ? currentPaper : paperData.paperId || currentPaper;
        paperTitle = paperData.title || `${selectedSubject.subject_name} - ${paperData.topic || 'Topical Paper'}`;
        // Extract paper number from paperType (e.g., 'p1-topical' -> 1)
        const paperTypeMatch = paperTypeString.match(/p(\d+)/);
        paperNumber = paperTypeMatch ? parseInt(paperTypeMatch[1]) : 1;
      } else {
        // Past paper - use currentPaper structure
        paperId = currentPaper.id || currentPaper;
        const paperNumberValue = typeof selectedPaperType === 'number' ? selectedPaperType : currentPaper.paperNumber || 1;
        paperTitle = currentPaper.title || `${selectedSubject.subject_name} ${currentPaper.year} ${currentPaper.session} Paper ${paperNumberValue}`;
        paperNumber = paperNumberValue;
      }
      
      const saveResult = await saveMCQAttempt({
        subjectCode: selectedSubject.subject_code,
        subjectName: selectedSubject.subject_name,
        paperId: paperId,
        paperTitle: paperTitle,
        paperNumber: paperNumber,
        paperType: isTopicalPaper ? 'topical' : 'past',
        results: processedResults,
        userAnswers: userAnswers,
        timeTaken: timeTaken,
        startedAt: paperStartTime || new Date().toISOString()
      });
      
      if (saveResult.success) {
        console.log('✅ Attempt saved successfully');
      } else {
        console.warn('⚠️ Failed to save attempt:', saveResult.error);
        // Don't block the user from seeing results if save fails
      }
    } catch (error) {
      console.error('Error saving attempt:', error);
      // Continue to show results even if save fails
    }
    
    setResults(processedResults);
    setCurrentView('results');
    // Reset start time
    setPaperStartTime(null);
  };

  const handleRetake = () => {
    setUserAnswers({});
    setResults(null);
    setCurrentView('review');
  };

  // English 1123 handlers
  const handleStartEnglishReading = (passageData) => {
    setEnglishPassageData(passageData);
    setEnglishStartTime(new Date().toISOString()); // Record start time for English reading
    setCurrentView('english-reading');
  };

  const handleEnglishComplete = async (resultsData) => {
    // Mark the answers
    const scoreDetails = englishMarking.markAnswers(
      resultsData.questions,
      resultsData.userAnswers
    );
    
    // Calculate time taken in seconds
    const startTime = englishStartTime ? new Date(englishStartTime) : new Date();
    const endTime = new Date();
    const timeTaken = Math.round((endTime - startTime) / 1000); // Convert to seconds
    
    // Save English attempt to database
    if (selectedSubject) {
      try {
        const saveResult = await saveEnglishAttempt({
          subjectCode: selectedSubject.subject_code,
          subjectName: selectedSubject.subject_name,
          paperId: englishPassageData?.passage?.id || 'english-reading-1',
          paperTitle: `English Reading - ${englishPassageData?.passage?.title || 'Passage'}`,
          results: {
            details: scoreDetails
          },
          userAnswers: resultsData.userAnswers,
          timeTaken: timeTaken,
          startedAt: englishStartTime || new Date().toISOString()
        });
        
        if (saveResult.success) {
          console.log('✅ English attempt saved successfully');
        } else {
          console.warn('⚠️ Failed to save English attempt:', saveResult.error);
        }
      } catch (error) {
        console.error('Error saving English attempt:', error);
      }
    }
    
    setEnglishResults({
      ...resultsData,
      scoreDetails
    });
    setCurrentView('english-results');
    // Reset start time
    setEnglishStartTime(null);
  };

  const handleEnglishRetry = () => {
    setCurrentView('english-reading');
    setEnglishResults(null);
  };

  const handleEnglishNewPassage = () => {
    setEnglishPassageData(null);
    setEnglishResults(null);
    setEnglishStartTime(null); // Reset start time
    setCurrentView('english-welcome');
  };

  // Check if we're on the reset password page
  const isResetPasswordPage = window.location.pathname === '/reset-password' || 
                              window.location.hash.includes('type=recovery');

  // Show loading while checking authentication
  if (loading && !isResetPasswordPage) {
    return (
      <div className="App" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div>Loading...</div>
      </div>
    );
  }

  // Show reset password page if on that route
  if (isResetPasswordPage) {
    return <ResetPassword />;
  }

  // Show login/signup if not authenticated
  if (!isAuthenticated) {
    if (authView === 'signup') {
      return <Signup onLoginClick={() => setAuthView('login')} />;
    }
    return <Login onSignupClick={() => setAuthView('signup')} />;
  }

  // Main app content for authenticated users
  return (
    <div className="App">
      <div className="dashboard-header" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '30px',
        borderRadius: '16px',
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="user-info">
          <div style={{ marginBottom: '15px' }}>
            <h1 style={{ 
              margin: '0 0 4px 0', 
              fontSize: '2rem', 
              fontWeight: 700,
              letterSpacing: '-0.5px',
              lineHeight: '1.2',
              color: 'white',
              textShadow: '0 2px 15px rgba(0,0,0,0.2)'
            }}>
              Excellence Tuition LMS
            </h1>
            <p style={{ 
              margin: 0, 
              fontSize: '0.95rem', 
              opacity: 0.9,
              fontWeight: 400,
              letterSpacing: '0.5px',
              fontStyle: 'italic',
              color: 'white',
              textShadow: '0 1px 8px rgba(0,0,0,0.15)'
            }}>
              By Adeel Kapasi
            </p>
          </div>
          <div>
            <p style={{ margin: '10px 0 0 0', opacity: 0.9, fontSize: '0.95rem' }}>
              Welcome, {userName || 'User'}! 👋
            </p>
            {currentView === 'subjects' && (
              <p style={{ margin: '5px 0 0 0', opacity: 0.8, fontSize: '0.85rem' }}>
                Ready to practice today?
              </p>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '15px' }}>
          <DateTimeDisplay />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="home-btn header-button"
              onClick={handleGoHome}
            >
              Home
            </button>
            <button 
              className="logout-btn header-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="app-container">
        {/* Role-based dashboard routing */}
        {currentView === 'subjects' && userRole === 'teacher' && (
          <TeacherDashboard onBackToSubjects={handleBackToSubjects} />
        )}
        {currentView === 'subjects' && userRole === 'admin' && (
          <AdminDashboard onBackToSubjects={handleBackToSubjects} />
        )}
            {currentView === 'board' && (userRole === 'student' || !userRole) && (
              <BoardSelector onSelectBoard={handleSelectBoard} />
            )}

            {currentView === 'subjects' && (userRole === 'student' || !userRole) && (
              <SubjectSelector 
                onSelectSubject={handleSelectSubject}
                selectedBoard={selectedBoard}
                onBackToBoard={handleBackToBoard}
                onViewTests={() => setCurrentView('student-tests')}
              />
            )}

            {currentView === 'physics-paper-type' && (
              <SelectionWrapper
                selectedSubject={selectedSubject}
                onBack={handleBackToSubjects}
              >
                <PhysicsPaperTypeSelector
                  onSelectPaperType={handleSelectPhysicsPaperType}
                />
              </SelectionWrapper>
            )}

            {currentView === 'chemistry-paper-type' && (
              <SelectionWrapper
                selectedSubject={selectedSubject}
                onBack={handleBackToSubjects}
              >
                <ChemistryPaperTypeSelector
                  onSelectPaperType={handleSelectChemistryPaperType}
                />
              </SelectionWrapper>
            )}

            {currentView === 'topical-selector' && (
              <div style={{ paddingBottom: '30px' }}>
                <div style={{ marginBottom: '15px', padding: '10px 15px', background: '#f8fafc', borderRadius: '8px', flexShrink: 0 }}>
                  {selectedSubject && (
                    <h3 style={{ margin: '5px 0 0 0', color: '#2d3748', fontSize: '1.1rem' }}>
                      {selectedSubject.subject_code} - {selectedSubject.subject_name}
                      {selectedPaperType && ` (${selectedPaperType.toUpperCase().replace('-', ' ')})`}
                    </h3>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <TopicalPaperSelector
                    papers={topicalPapers}
                    isLoading={topicalLoading}
                    onSelectPaper={handleSelectTopicalPaper}
                    onBack={handleTopicalBack}
                  />
                </div>
              </div>
            )}

            {currentView === 'topical-placeholder' && (
              <PlaceholderView
                title="Topical Papers Coming Soon"
                message={selectedPaperType ? (
                  <>
                    Topical {selectedPaperType.toUpperCase().replace('-', ' ')} papers are currently being prepared.
                    <br />
                    Please check back soon or use Past Papers for practice.
                  </>
                ) : 'Papers are currently being prepared. Please check back soon.'}
                icon="📚"
                onBack={handleBackToSubjects}
                backLabel="Back to Subjects"
                secondaryAction={() => {
                  setCurrentView('chemistry-paper-type');
                  setSelectedPaperType(null);
                }}
                secondaryLabel="← Back to Paper Selection"
              />
            )}

            {currentView === 'selector' && (
              <div style={{ paddingBottom: '30px' }}>
                <div style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={handleBackFromPaperSelector}
                    style={{ marginBottom: '10px' }}
                  >
                    ← Back {selectedSubject && (needsPaperTypeSelector(selectedSubject.subject_code) || selectedSubject.subject_code === '0620' || selectedSubject.subject_code === '5070') ? 'to Paper Selection' : 'to Subjects'}
                  </button>
                  {selectedSubject && (
                    <h3 style={{ margin: '10px 0 0 0', color: '#2d3748' }}>
                      {selectedSubject.subject_code} - {selectedSubject.subject_name}
                      {selectedPaperType && typeof selectedPaperType === 'number' && ` (Paper ${selectedPaperType})`}
                      {selectedPaperType && typeof selectedPaperType === 'string' && selectedPaperType.includes('past') && ` (${selectedPaperType.replace('-past', '').toUpperCase()})`}
                    </h3>
                  )}
                </div>
                <PaperSelector
                  papers={papers}
                  onSelectPaper={handleSelectPaper}
                />
              </div>
            )}

        {currentView === 'review' && currentPaper && (
          <PaperReview
            paper={currentPaper}
            paperData={paperData}
            onBackToPapers={handleBackToPapers}
            onSubmit={handleSubmit}
            userAnswers={userAnswers}
            setUserAnswers={setUserAnswers}
          />
        )}

        {currentView === 'results' && results && paperData && (
          <div className="topical-results-view">
            <div className="topical-results-header">
              <h2>📖 Topical Review Results</h2>
              <div className="topical-results-actions">
                <button className="btn btn-secondary" onClick={handleBackToPapers}>
                  Back to Papers
                </button>
                <button className="btn btn-primary" onClick={handleRetake}>
                  Retake This Topic
                </button>
              </div>
            </div>

            <div className="topical-results-layout">
              <div className="topical-results-questions">
                {results.isTheoryPaper ? (
                  <>
                    <div className="topical-summary-bar">
                      <div className="summary-item unanswered">📝 Answered: {results.total - results.unanswered}/{results.total}</div>
                      <div className="summary-item unanswered">⚪ Unanswered: {results.unanswered}</div>
                      <div className="summary-item score">Practice Mode</div>
                    </div>
                    <h3>📝 Theory Questions - Review Your Answers</h3>
                    <p style={{ marginBottom: '20px', color: '#718096', fontSize: '0.95rem' }}>
                      Compare your answers with the model answers below. This is for practice and self-assessment.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="topical-summary-bar">
                      <div className="summary-item correct">✅ Correct: {results.correct}</div>
                      <div className="summary-item incorrect">❌ Incorrect: {results.incorrect}</div>
                      <div className="summary-item unanswered">⚪ Unanswered: {results.unanswered}</div>
                      <div className="summary-item score">Score: {results.percentage || 0}%</div>
                    </div>
                    <h3>🧪 Question Paper</h3>
                  </>
                )}
                <div className="topical-question-list results-mode">
                  {paperData.questions.map((question, index) => {
                    const questionNumber = question.number || index + 1;
                    const detail = results.details[questionNumber] || {};
                    const isTheoryQuestion = detail.status === 'theory' || results.isTheoryPaper;
                    
                    return (
                      <div key={questionNumber} className={`topical-question-card results ${detail.status}`}>
                        <div className="topical-question-header">
                          <span className="topical-question-number">Q{questionNumber}</span>
                          {!isTheoryQuestion && (
                            <span className="topical-result-status">
                              {detail.status === 'correct' ? '✅ Correct' :
                                detail.status === 'incorrect' ? '❌ Incorrect' :
                                '⚪ Unanswered'}
                            </span>
                          )}
                          {isTheoryQuestion && (
                            <span className="topical-result-status">
                              {question.marks || detail.marks || 'N/A'} marks
                            </span>
                          )}
                        </div>
                        <p className="topical-question-text" style={{ color: '#000000' }}>
                          {question.text || question.questionText || question.prompt || ''}
                        </p>
                        {(question.image || question.questionImage) && (
                          <div className="topical-question-image-wrapper">
                            <img
                              src={question.image || question.questionImage}
                              alt={`Question ${questionNumber}`}
                              className="topical-question-image"
                            />
                          </div>
                        )}
                        
                        {isTheoryQuestion ? (
                          <>
                            <div className="theory-answer-comparison" style={{ marginTop: '20px' }}>
                              <div className="theory-user-answer theory-user-answer-box">
                                <h4>📝 Your Answer:</h4>
                                <p>
                                  {detail.userAnswer || 'No answer provided'}
                                </p>
                              </div>
                              
                              <div className="theory-model-answer theory-model-answer-box">
                                <h4>✅ Model Answer:</h4>
                                <p>
                                  {detail.modelAnswer || question.modelAnswer || 'Model answer not available'}
                                </p>
                                
                                {detail.markingPoints && detail.markingPoints.length > 0 && (
                                  <div style={{ marginTop: '15px' }}>
                                    <h5 style={{ margin: '0 0 10px 0', color: '#22543d', fontSize: '0.95rem' }}>
                                      🔑 Key Points to Include:
                                    </h5>
                                    <ul style={{ 
                                      margin: 0, 
                                      paddingLeft: '20px', 
                                      color: '#2f855a',
                                      lineHeight: '1.8'
                                    }}>
                                      {detail.markingPoints.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="topical-options results-mode">
                              {Object.entries(question.options || {}).map(([optionKey, optionText]) => {
                                const label = optionKey.toUpperCase();
                                const isCorrect = detail.correctAnswer === label;
                                const isSelected = detail.userAnswer === label;
                                return (
                                  <div
                                    key={optionKey}
                                    className={`topical-option result ${isCorrect ? 'correct' : ''} ${isSelected && !isCorrect ? 'selected' : ''}`}
                                  >
                                    <span className="topical-option-label">{label}</span>
                                    <span className="topical-option-text">{optionText}</span>
                                    {isCorrect && <span className="topical-option-badge correct">Correct</span>}
                                    {isSelected && !isCorrect && <span className="topical-option-badge incorrect">Your Answer</span>}
                                  </div>
                                );
                              })}
                            </div>
                            {detail.explanation && (
                              <div className="topical-explanation">
                                <h4>Explanation</h4>
                                <p>{detail.explanation.explanation || detail.explanation}</p>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

            {currentView === 'english-welcome' && (
              <SelectionWrapper
                selectedSubject={selectedSubject}
                onBack={handleBackToSubjects}
                contentClassName="english-welcome-content"
              >
                <EnglishWelcome onStartReading={handleStartEnglishReading} />
              </SelectionWrapper>
            )}

            {currentView === 'english-reading' && englishPassageData && (
              <div>
                <div style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setCurrentView('english-welcome')}
                    style={{ marginBottom: '10px' }}
                  >
                    ← Back to Passage Selection
                  </button>
                </div>
                <EnglishReading 
                  passageData={englishPassageData}
                  onComplete={handleEnglishComplete}
                />
              </div>
            )}

            {currentView === 'english-results' && englishResults && (
              <div>
                <div style={{ marginBottom: '20px', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={handleBackToSubjects}
                    style={{ marginBottom: '10px' }}
                  >
                    ← Back to Subjects
                  </button>
                </div>
                <EnglishResults 
                  results={englishResults}
                  onRetry={handleEnglishRetry}
                  onNewPassage={handleEnglishNewPassage}
                  onBackToSubjects={handleBackToSubjects}
                />
              </div>
            )}

            {/* Test System Views */}
            {currentView === 'student-tests' && (userRole === 'student' || !userRole) && (
              <StudentTestList
                onTakeTest={(testId) => {
                  setSelectedTestId(testId);
                  setCurrentView('test-taking');
                }}
                onViewResults={(attemptId) => {
                  setSelectedAttemptId(attemptId);
                  setCurrentView('test-results');
                }}
              />
            )}

            {currentView === 'test-taking' && selectedTestId && (
              <TestTaking
                testId={selectedTestId}
                onBack={() => setCurrentView('student-tests')}
                onSubmit={async (attemptData) => {
                  setSelectedAttemptId(attemptData.id);
                  setCurrentView('test-results');
                }}
              />
            )}

            {currentView === 'test-results' && selectedAttemptId && (
              <TestResults
                attemptId={selectedAttemptId}
                onBack={() => setCurrentView('student-tests')}
              />
            )}
          </div>
        </div>
      );
    }

export default App;
