import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import data from '../data.json';

const DEFAULT_TIME = 60;
const DEFAULT_DIFFICULTY = 'easy';
const DEFAULT_MODE = 'timed';

function getRandomText(difficulty) {
  const texts = data[difficulty] || [];
  if (!texts.length) return '';
  return texts[Math.floor(Math.random() * texts.length)].text;
}

function App() {
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY);
  const [mode, setMode] = useState(DEFAULT_MODE);
  const [currentText, setCurrentText] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [testStarted, setTestStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [correctChars, setCorrectChars] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [personalBest, setPersonalBest] = useState(() => parseInt(localStorage.getItem('personalBest'), 10) || 0);
  const [hasCompletedTest, setHasCompletedTest] = useState(() => localStorage.getItem('hasCompletedTest') === 'true');
  const [resultTitle, setResultTitle] = useState('');
  const [resultMessage, setResultMessage] = useState('');

  const textAreaRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  const displayedTime = mode === 'timed' ? `${timeLeft}s` : `${elapsedTime}s`;

  const renderedText = useMemo(
    () => currentText.split('').map((character, index) => {
      const isTyped = index < inputValue.length;
      const isCurrent = index === inputValue.length;
      const isCorrect = isTyped && inputValue[index] === character;
      const className = isTyped ? (isCorrect ? 'correct' : 'incorrect') : isCurrent ? 'current' : '';

      return (
        <span key={index} className={className}>
          {character}
        </span>
      );
    }),
    [currentText, inputValue]
  );

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const computeFinalStats = () => {
    const finalTime = mode === 'timed'
      ? DEFAULT_TIME - timeLeft
      : Math.max(Math.floor((Date.now() - startTimeRef.current) / 1000), 1);
    const safeSeconds = Math.max(finalTime, 1);
    const finalWpm = Math.round((correctChars / 5) / (safeSeconds / 60)) || 0;
    const finalAccuracy = (correctChars + errorCount) > 0
      ? Math.round((correctChars / (correctChars + errorCount)) * 100)
      : 100;

    return {
      finalTime,
      finalWpm,
      finalAccuracy,
    };
  };

  const endTest = () => {
    if (!testStarted) return;

    clearTimer();
    setTestStarted(false);
    setShowResult(true);

    const { finalWpm, finalAccuracy } = computeFinalStats();
    setWpm(finalWpm);
    setAccuracy(finalAccuracy);

    const previousBest = personalBest;
    if (finalWpm > previousBest) {
      setPersonalBest(finalWpm);
      localStorage.setItem('personalBest', finalWpm.toString());
    }

    if (!hasCompletedTest) {
      setResultTitle('Baseline Established!');
      setResultMessage('Great start! Your baseline is set.');
      setHasCompletedTest(true);
      localStorage.setItem('hasCompletedTest', 'true');
    } else if (finalWpm > previousBest) {
      setResultTitle('High Score Smashed!');
      setResultMessage("Amazing! You've smashed your high score!");
      confetti();
    } else {
      setResultTitle('Test Complete!');
      setResultMessage('Solid run. Keep pushing to beat your high score.');
    }
  };

  const startTest = (forceNew = false) => {
    if (testStarted && !forceNew) return;

    const selectedText = getRandomText(difficulty);
    setCurrentText(selectedText);
    setInputValue('');
    setShowResult(false);
    setTestStarted(true);
    setTimeLeft(DEFAULT_TIME);
    setElapsedTime(0);
    setWpm(0);
    setAccuracy(100);
    setCorrectChars(0);
    setErrorCount(0);
    setTotalChars(0);
    startTimeRef.current = Date.now();

    setTimeout(() => {
      textAreaRef.current?.focus();
    }, 0);
  };

  const updateStats = (value) => {
    const total = value.length;
    const correct = value.split('').reduce((count, char, index) => {
      return count + (char === currentText[index] ? 1 : 0);
    }, 0);

    const elapsed = mode === 'timed'
      ? DEFAULT_TIME - timeLeft
      : Math.max(Math.floor((Date.now() - startTimeRef.current) / 1000), 0);

    const insertedLength = Math.max(value.length - inputValue.length, 0);
    let newErrors = 0;
    if (insertedLength > 0) {
      const startIndex = inputValue.length;
      const insertedText = value.slice(startIndex);
      for (let i = 0; i < insertedText.length; i += 1) {
        const charIndex = startIndex + i;
        const expected = currentText[charIndex] || '';
        if (insertedText[i] !== expected) {
          newErrors += 1;
        }
      }
    }

    const updatedErrorCount = errorCount + newErrors;
    const safeSeconds = Math.max(elapsed, 1);
    const currentWpm = Math.round((correct / 5) / (safeSeconds / 60)) || 0;
    const currentAccuracy = (correct + updatedErrorCount) > 0
      ? Math.round((correct / (correct + updatedErrorCount)) * 100)
      : 100;

    setInputValue(value);
    setCorrectChars(correct);
    setErrorCount(updatedErrorCount);
    setTotalChars(total);
    setWpm(currentWpm);
    setAccuracy(currentAccuracy);

    if (currentText && total >= currentText.length) {
      endTest();
    }
  };

  useEffect(() => {
    if (!testStarted) return undefined;

    clearTimer();
    timerRef.current = setInterval(() => {
      const now = Date.now();
      setElapsedTime(Math.max(Math.floor((now - startTimeRef.current) / 1000), 0));

      if (mode === 'timed') {
        setTimeLeft((previous) => {
          if (previous <= 1) {
            endTest();
            return 0;
          }
          return previous - 1;
        });
      }
    }, 1000);

    return clearTimer;
  }, [testStarted, mode]);

  return (
    <div className="app-container">
      <header>
        <h1>Typing Speed Test</h1>
        <div className="personal-best">
          <p>Personal best: {personalBest} WPM</p>
        </div>
      </header>

      <section className="stats">
        <div className="current-stats">
          <p>WPM: <span className="wpm-num">{wpm}</span></p>
          <p>Accuracy: {accuracy}%</p>
          <p>Time: {displayedTime}</p>
        </div>

        <div className="container">
          <div className="difficulty">
            <h2>Difficulty:</h2>
            {['easy', 'medium', 'hard'].map((level) => (
              <label key={level}>
                <input
                  type="radio"
                  name="difficulty"
                  value={level}
                  checked={difficulty === level}
                  onChange={() => setDifficulty(level)}
                  disabled={testStarted}
                />
                <span>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
              </label>
            ))}
          </div>

          <div className="mode">
            <h2>Mode:</h2>
            {[
              { value: 'timed', label: 'Timed (60s)' },
              { value: 'passage', label: 'Passage' }
            ].map((option) => (
              <label key={option.value}>
                <input
                  type="radio"
                  name="mode"
                  value={option.value}
                  checked={mode === option.value}
                  onChange={() => setMode(option.value)}
                  disabled={testStarted}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </section>

      <div className="linea" />

      <section id="master">
        <div className="start-background">
          {!testStarted ? (
            <div className="texto-fondo">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae ipsam ab eligendi dolore animi ut, quas hic dolorem, tenetur temporibus consequuntur ullam voluptatibus minima quisquam? Ipsam eveniet ullam temporibus cum? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis quidem odit similique ex illum minima, nostrum saepe aspernatur corrupti dolores non nulla commodi incidunt, consequatur soluta dolor! Aperiam, nesciunt reiciendis! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Harum, quia molestiae! Perferendis doloribus harum non? Architecto, excepturi exercitationem. Pariatur blanditiis aliquid accusamus accusantium asperiores ea obcaecati nemo libero dignissimos reprehenderit.
            </div>
          ) : (
            <div className="text-display challenge-text">{renderedText}</div>
          )}

          <section id="start-section" className={testStarted ? 'hidden' : 'visible'}>
            <button type="button" onClick={() => startTest(true)}>
              Start Typing Test
            </button>
            <p>Or click the text and start typing</p>
          </section>
        </div>

        <div id="text-section" className={testStarted ? 'visible' : 'hidden'}>
          <textarea
            id="input-area"
            ref={textAreaRef}
            placeholder="Start typing here..."
            value={inputValue}
            onChange={(event) => updateStats(event.target.value)}
          />
        </div>

        <section id="test-complete" className={showResult ? 'visible' : 'hidden'}>
          <h2>{resultTitle || 'Test Complete!'}</h2>
          <p>{resultMessage}</p>
          <div className="result-cards">
            <div className="result-card">
              <p className="card-label">WPM</p>
              <p className="card-value">{wpm}</p>
            </div>
            <div className="result-card">
              <p className="card-label">Accuracy</p>
              <p className="card-value">{accuracy}%</p>
            </div>
            <div className="result-card">
              <p className="card-label">Characters</p>
              <p className="card-value">{correctChars}/{errorCount}</p>
            </div>
          </div>
          <button type="button" onClick={() => startTest(true)}>
            Go Again
          </button>
        </section>
      </section>

      <footer className="attribution">
        <p>Coded by <a href="#">AlvaCode</a>.</p>
      </footer>
    </div>
  );
}

export default App;
