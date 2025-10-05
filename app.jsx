const BANK = [
  { key: 'Q', keyCode: 81, id: 'Heater-1', url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3' },
  { key: 'W', keyCode: 87, id: 'Heater-2', url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3' },
  { key: 'E', keyCode: 69, id: 'Heater-3', url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3' },
  { key: 'A', keyCode: 65, id: 'Heater-4', url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3' },
  { key: 'S', keyCode: 83, id: 'Clap', url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3' },
  { key: 'D', keyCode: 68, id: 'Open-HH', url: 'https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3' },
  { key: 'Z', keyCode: 90, id: "Kick-n'-Hat", url: 'https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3' },
  { key: 'X', keyCode: 88, id: 'Kick', url: 'https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3' },
  { key: 'C', keyCode: 67, id: 'Closed-HH', url: 'https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3' }
];

function DrumPad({ pad, onTrigger }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key.toUpperCase() === pad.key) {
        onTrigger(pad);
        ref.current && ref.current.classList.add('active');
        setTimeout(() => ref.current && ref.current.classList.remove('active'), 100);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pad, onTrigger]);

  const clickPlay = () => onTrigger(pad);

  return (
    <button ref={ref} className="drum-pad" id={pad.id} onClick={clickPlay}>
      {pad.key}
      <audio className="clip" id={pad.key} src={pad.url} preload="auto" />
    </button>
  );
}

function App() {
  const [display, setDisplay] = React.useState('Pronto');

  const trigger = React.useCallback((pad) => {
    const audio = document.getElementById(pad.key);
    if (audio) {
      audio.currentTime = 0;
      audio.play();
      setDisplay(pad.id);
    }
  }, []);

  return (
    <div className="app">
      <div className="header">
        <h1>Drum Machine</h1>
        <div id="display">{display}</div>
      </div>
      <div className="grid">
        {BANK.map((p) => (
          <DrumPad key={p.key} pad={p} onTrigger={trigger} />
        ))}
      </div>
      <div className="footer">freeCodeCamp – Front End Libraries</div>
    </div>
  );
}
ReactDOM.render(<App />, document.getElementById('root'));
