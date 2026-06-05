import Player from "../chars/Player";
import PurpleTabby from "../chars/PurpleTabby";
import WhiteBulldog from "../chars/WhiteBulldog";

type BattleScreenProps = {
  monster: {
    id: number;
    x: number;
    y: number;
    type: "PurpleTabby" | "WhiteBulldog";
    hp: number;
  };
  playerHp: number;
  isAttackDisabled: boolean;
  playerJiggle: boolean;
  monsterJiggle: boolean;
  onAttack: () => void;
  onRun: () => void;
};

const BattleScreen = ({ monster, playerHp, isAttackDisabled, playerJiggle, monsterJiggle, onAttack, onRun }: BattleScreenProps) => {
  const monsterName = monster.type === "WhiteBulldog" ? "White Bulldog" : "Purple Tabby";
  const monsterMaxHp = monster.type === "WhiteBulldog" ? 15 : 10;
  const hpPercent = Math.max(0, Math.min(100, (monster.hp / monsterMaxHp) * 100));

  return (
    <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Monster Encounter</div>
          <div className="text-sm text-slate-500">{monsterName} appears!</div>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        <div className="relative flex flex-col items-end">
          <div className={`z-10 pr-4 flex flex-col items-center ${monsterJiggle ? "jiggle" : ""}`}>
            {monster.type === "WhiteBulldog" ? (
              <WhiteBulldog type="battle" />
            ) : (
              <PurpleTabby type="battle" />
            )}
          </div>
          <div className="top-20 py-1 px-2 rounded-lg bg-white absolute z-50 text-slate-700 text-xs right-32 shadow">{monsterName}</div>
          <div className="mt-8 w-50 h-4 bg-red-500 rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-green-500 rounded-full" style={{ width: `${hpPercent}%` }} />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
              {monster.hp} / {monsterMaxHp}
            </div>
          </div>
        </div>
        <div className="relative flex flex-col items-start">
          <div className={`z-10 pl-4 ${playerJiggle ? "jiggle" : ""}`}>
            <Player type="battle" />
          </div>
          <div className="top-18 py-1 px-2 rounded-lg bg-white absolute z-50 text-slate-700 text-xs left-36 shadow">Player</div>
          <div className="mt-10 w-50 z-20 h-4 bg-red-500 rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-green-500 rounded-full" style={{ width: `${playerHp * 10}%` }} />
            <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
              {playerHp} / 10
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          className={`rounded-xl px-4 py-2 text-white ${isAttackDisabled ? "bg-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          onClick={onAttack}
          disabled={isAttackDisabled}
        >
          Punch
        </button>
        <button
          type="button"
          className="rounded-xl bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
          onClick={onRun}
        >
          Run
        </button>
      </div>
    </div>
  );
};

export default BattleScreen;
