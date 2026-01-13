const BOARD_KEY = 'selected_board';

export const saveBoardPreference = (board) => {
  if (!board) return;
  try {
    localStorage.setItem(BOARD_KEY, JSON.stringify(board));
  } catch (error) {
    console.warn('Could not save board preference:', error);
  }
};

export const getBoardPreference = () => {
  try {
    const stored = localStorage.getItem(BOARD_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.warn('Could not read board preference:', error);
    return null;
  }
};

export const clearBoardPreference = () => {
  try {
    localStorage.removeItem(BOARD_KEY);
  } catch (error) {
    console.warn('Could not clear board preference:', error);
  }
};

