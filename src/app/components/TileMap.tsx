"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import tiles from "./tiles";
import Player from "./chars/Player";
import PurpleTabby from "./chars/PurpleTabby";
import WhiteBulldog from "./chars/WhiteBulldog";
import BattleScreen from "./battle/Screen";
import { initialPlayerPosition, mapData, viewportSize } from "../data/map";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function TileMap() {
  type EnemyType = "PurpleTabby" | "WhiteBulldog";
  type Monster = {
    id: number;
    x: number;
    y: number;
    type: EnemyType;
  };
  type BattleMonster = Monster & {
    hp: number;
  };

  const [player, setPlayer] = useState(initialPlayerPosition);
  const [playerHp, setPlayerHp] = useState(10);
  const playerMaxHp = 10;
  const [monsters, setMonsters] = useState<Monster[]>([]);
  const [battleMonster, setBattleMonster] = useState<BattleMonster | null>(null);
  const [lastMoveDir, setLastMoveDir] = useState<{ dx: number; dy: number } | null>(null);
  const [stepsMoved, setStepsMoved] = useState(0);
  const [isAttackDisabled, setIsAttackDisabled] = useState(false);
  const [playerJiggle, setPlayerJiggle] = useState(false);
  const [monsterJiggle, setMonsterJiggle] = useState(false);
  const nextMonsterId = useRef(1);
  const stepsRef = useRef(0);
  const monstersRef = useRef(monsters);
  const playerAttackDamage = 5;
  const monsterAttackDamage = 2;
  const runPenalty = 1;
  const enemyMaxHp: Record<EnemyType, number> = {
    PurpleTabby: 10,
    WhiteBulldog: 15,
  };

  const maxMonsters = 5; // maximum monsters allowed on the map
  const spawnStepInterval = 15; // generate one monster every 15 player moves

  const mapWidth = mapData[0]?.length ?? 0;
  const mapHeight = mapData.length;
  const halfViewport = Math.floor(viewportSize / 2);

  const visibleTiles = useMemo(() => {
    const rows = [];
    const startY = clamp(player.y - halfViewport, 0, mapHeight - viewportSize);
    const startX = clamp(player.x - halfViewport, 0, mapWidth - viewportSize);

    for (let row = 0; row < viewportSize; row += 1) {
      const y = startY + row;
      const rowTiles = [];
      for (let col = 0; col < viewportSize; col += 1) {
        const x = startX + col;
        const monsterAtCell = monsters.find((m) => m.x === x && m.y === y);
        rowTiles.push({
          x,
          y,
          tileId: mapData[y]?.[x] ?? "Grass1",
          hasPlayer: x === player.x && y === player.y,
          monsterType: monsterAtCell?.type,
        });
      }
      rows.push(rowTiles);
    }

    return rows;
  }, [player, halfViewport, mapHeight, mapWidth, monsters]);

  useEffect(() => {
    monstersRef.current = monsters;
  }, [monsters]);

  useEffect(() => {
    stepsRef.current = stepsMoved;
  }, [stepsMoved]);

  const spawnMonsterOnEdge = (center: { x: number; y: number }) => {
    if (monstersRef.current.length >= maxMonsters) return;

    const startY = clamp(center.y - halfViewport, 0, mapHeight - viewportSize);
    const startX = clamp(center.x - halfViewport, 0, mapWidth - viewportSize);
    const edgeCoords: { x: number; y: number }[] = [];

    for (let x = startX; x < startX + viewportSize; x++) {
      edgeCoords.push({ x, y: startY });
      edgeCoords.push({ x, y: startY + viewportSize - 1 });
    }
    for (let y = startY + 1; y < startY + viewportSize - 1; y++) {
      edgeCoords.push({ x: startX, y });
      edgeCoords.push({ x: startX + viewportSize - 1, y });
    }

    const filtered = edgeCoords.filter(
      (c) => !(c.x === center.x && c.y === center.y) && !monstersRef.current.some((m) => m.x === c.x && m.y === c.y)
    );
    if (filtered.length === 0) return;

    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    const type: EnemyType = Math.random() < 0.25 ? "WhiteBulldog" : "PurpleTabby";
    const id = nextMonsterId.current++;
    setMonsters((prev) => {
      const next = [...prev, { id, x: pick.x, y: pick.y, type }];
      monstersRef.current = next;
      return next;
    });
  };

  const findRunPosition = () => {
    const occupied = new Set(monstersRef.current.map((m) => `${m.x},${m.y}`));
    const tryPosition = (x: number, y: number) => {
      return (
        x >= 0 && x < mapWidth &&
        y >= 0 && y < mapHeight &&
        !occupied.has(`${x},${y}`)
      );
    };

    if (lastMoveDir) {
      const backX = player.x - lastMoveDir.dx;
      const backY = player.y - lastMoveDir.dy;
      if (tryPosition(backX, backY)) return { x: backX, y: backY };
    }

    const directions = [
      { dx: 0, dy: -1 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
      { dx: 1, dy: 0 },
    ];

    for (const dir of directions) {
      const nextX = player.x + dir.dx;
      const nextY = player.y + dir.dy;
      if (tryPosition(nextX, nextY)) return { x: nextX, y: nextY };
    }

    return player;
  };

  const handleAttack = () => {
    if (!battleMonster || isAttackDisabled) return;
    setIsAttackDisabled(true);
    setMonsterJiggle(true);

    const newMonsterHp = Math.max(0, battleMonster.hp - playerAttackDamage);
    setBattleMonster({ ...battleMonster, hp: newMonsterHp });

    setTimeout(() => {
      setMonsterJiggle(false);
      setPlayerJiggle(true);

      setPlayerHp((currentPlayerHp) => {
        const nextHp = Math.max(0, currentPlayerHp - monsterAttackDamage);
        if (nextHp === 0) {
          window.alert("You lose");
          window.location.reload();
        }
        return nextHp;
      });

      setTimeout(() => setPlayerJiggle(false), 300);

      if (newMonsterHp <= 0) {
        setMonsters((current) => current.filter((monster) => monster.id !== battleMonster.id));
        monstersRef.current = monstersRef.current.filter((monster) => monster.id !== battleMonster.id);
        setBattleMonster(null);
        setIsAttackDisabled(false);
      } else {
        setIsAttackDisabled(false);
      }
    }, 2000);
  };

  const handleRun = () => {
    setPlayerHp((currentPlayerHp) => {
      const nextHp = Math.max(0, currentPlayerHp - runPenalty);
      if (nextHp === 0) {
        window.alert("You lose");
        window.location.reload();
      }
      return nextHp;
    });

    const runTarget = findRunPosition();
    setPlayer(runTarget);
    setBattleMonster(null);
  };

  // spawn one monster on mount (initial monster)
  useEffect(() => {
    if (monsters.length === 0) spawnMonsterOnEdge({ x: player.x, y: player.y });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (battleMonster) return; // block movement while in battle

      const delta = {
        ArrowUp: { dx: 0, dy: -1 },
        ArrowDown: { dx: 0, dy: 1 },
        ArrowLeft: { dx: -1, dy: 0 },
        ArrowRight: { dx: 1, dy: 0 },
      } as const;

      const move = delta[event.key as keyof typeof delta];
      if (!move) return;

      event.preventDefault();
      setLastMoveDir(move);

      setPlayer((current) => {
        const newX = clamp(current.x + move.dx, 0, mapWidth - 1);
        const newY = clamp(current.y + move.dy, 0, mapHeight - 1);
        if (newX === current.x && newY === current.y) return current;

        const monster = monstersRef.current.find((m) => m.x === newX && m.y === newY);

        // step counter
        const newSteps = stepsRef.current + 1;
        setStepsMoved(newSteps);
        stepsRef.current = newSteps;
        
        // heal player every 5 steps
        if (newSteps % 5 === 0) {
          setPlayerHp((current) => Math.min(playerMaxHp, current + 1));
        }

        if (monster) {
          setBattleMonster({ ...monster, hp: enemyMaxHp[monster.type] });
        }

        // spawn every `spawnStepInterval` steps on the visible edge
        // change `spawnStepInterval` above to 15 if you want a slower spawn rate
        if (newSteps % spawnStepInterval === 0 && monstersRef.current.length < maxMonsters) {
          spawnMonsterOnEdge({ x: newX, y: newY });
        }

        return { x: newX, y: newY };
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mapWidth, mapHeight, battleMonster]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-center">
        {/* <p className="text-xl font-semibold">Static map from JSON</p> */}
        <p className="text-xl font-semibold">Let's Hunt!</p>
        <p className="text-sm text-slate-600">
          Use arrow keys to move the player. {/** The map is fixed in `src/app/data/map.ts`. */}
        </p>
        {/* <p className="mt-2 text-sm">
          Player position: x: {player.x}, y: {player.y}
        </p> */}
      </div>

      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${viewportSize}, minmax(0, 1fr))`,
          gap: 2,
        }}
      >
        {visibleTiles.flat().map((cell) => {
          const TileComponent = tiles[cell.tileId];
            return (
              <div key={`${cell.x}-${cell.y}`} className="relative">
                <TileComponent />
                {cell.monsterType ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "grid",
                      placeItems: "center",
                      pointerEvents: "none",
                    }}
                  >
                    {cell.monsterType === "WhiteBulldog" ? (
                      <WhiteBulldog type="default" />
                    ) : (
                      <PurpleTabby type="default" />
                    )}
                  </div>
                ) : null}
                {cell.hasPlayer ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "grid",
                      placeItems: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <Player type="default"  />
                  </div>
                ) : null}
              </div>
            );
        })}
      </div>

      {battleMonster ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 px-4 py-8">
          <BattleScreen
            monster={battleMonster}
            playerHp={playerHp}
            isAttackDisabled={isAttackDisabled}
            playerJiggle={playerJiggle}
            monsterJiggle={monsterJiggle}
            onAttack={handleAttack}
            onRun={handleRun}
          />
        </div>
      ) : null}
    </div>
  );
}
