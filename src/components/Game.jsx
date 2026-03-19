import { useState, useEffect } from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return { isPlayer, isDamage: true, text: ` takes ${damage} damages` };
}

// Create a healing log
function createLogHeal(healing) {
  return { isPlayer: true, isDamage: false, text: ` heal ${healing} life points` };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [currentRound, setCurrentRound] = useState(0);
  const [logs, setLogs] = useState([]);
  const [gameOver, setGameOver] = useState(null);

  useEffect(() => {
    if (playerHealth <= 0 && monsterHealth <= 0) {
      setGameOver("Draw");
    } else if (playerHealth <= 0) {
      setGameOver("You Lost");
    } else if (monsterHealth <= 0) {
      setGameOver("You Won");
    }
  }, [playerHealth, monsterHealth]);

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  function attackHandler() {
    const damage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));

    setCurrentRound((prev) => prev + 1);

    setLogs((prev) => [
      { isPlayer: true, isDamage: true, text: ` takes ${damage} damages` },
      { isPlayer: false, isDamage: true, text: ` takes ${monsterDamage} damages` },
      ...prev,
    ]);
  }

  function specialAttackHandler() {
    if (currentRound % 3 !== 0) return;

    const damage = getRandomValue(10, 25);
    const monsterDamage = getRandomValue(8, 15);

    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    setPlayerHealth((prev) => Math.max(prev - monsterDamage, 0));

    setCurrentRound((prev) => prev + 1);

    setLogs((prev) => [
      { isPlayer: true, isDamage: true, text: ` takes ${damage} damages (Special)` },
      { isPlayer: false, isDamage: true, text: ` takes ${monsterDamage} damages` },
      ...prev,
    ]);
  }

  function healHandler() {
    const heal = getRandomValue(8, 20);
    const monsterDamage = getRandomValue(8, 15);

    setPlayerHealth((prev) => {
      const healed = Math.min(prev + heal, 100);
      return Math.max(healed - monsterDamage, 0);
    });

    setCurrentRound((prev) => prev + 1);

    setLogs((prev) => [
      { isPlayer: true, isDamage: false, text: ` heal ${heal} life points` },
      { isPlayer: false, isDamage: true, text: ` takes ${monsterDamage} damages` },
      ...prev,
    ]);
  }

  function giveUpHandler() {
    setPlayerHealth(0);
  }

  function restartGameHandler() {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setCurrentRound(0);
    setLogs([]);
    setGameOver(null);
  }

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const canUseSpecial = currentRound > 0 && currentRound % 3 === 0;

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      {gameOver && (
        <section className="container">
          <h2>{gameOver}</h2>
          <button onClick={restartGameHandler}>Start New Game</button>
        </section>
      )}

      {/* Monster HP */}
      <section className="container">
        <h2>Monster HP</h2>
        <div className="healthbar">
          <div className="healthbar__value" style={{ width: monsterHealth + "%", backgroundColor: monsterHealth <= 20 ? "red" : undefined }} />
        </div>
      </section>

      {/* Player HP */}
      <section className="container">
        <h2>Your HP</h2>
        <div className="healthbar">
          <div className="healthbar__value" style={{ width: playerHealth + "%", backgroundColor: playerHealth <= 20 ? "red" : undefined }} />
        </div>
      </section>

      {/* Controls */}
      {!gameOver && (
        <section id="controls">
          <button onClick={attackHandler}>Attack</button>
          <button onClick={specialAttackHandler} disabled={!canUseSpecial}>
            Special Attack
          </button>
          <button onClick={healHandler}>Heal</button>
          <button onClick={giveUpHandler}>Kill yourself</button>
        </section>
      )}

      {/* Battle Log */}
      {logs.length > 0 && (
        <section className="container" id="log">
          <h2>Battle Log</h2>
          <ul>
            {logs.map((log, i) => (
              <li key={i}>
                <span className={log.isPlayer ? "log--player" : "log--monster"}>
                  {log.isPlayer ? "Player" : "Monster"}
                </span>
                <span className={log.isDamage ? "log--damage" : "log--heal"}>
                  {log.text}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default Game;