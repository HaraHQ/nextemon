import TileMap from "./components/TileMap";

export default function Home() {
  return (
    <div className="px-4 py-8">
      <h1 className="text-3xl font-bold">Welcome to HaraHQ RPG</h1>
      <p className="mt-4 text-lg">
        Play pokemon like RPG and enjoy the adventure!
      </p>

      <div className="mt-8 flex justify-center">
        <TileMap />
      </div>
    </div>
  );
}
