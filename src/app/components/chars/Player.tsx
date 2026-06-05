type PlayerView = {
  type: "default" | "battle";
};

const Player = ({ type = "default" }: PlayerView) => {
  if (type === "default") {
    return (
      <div
        style={{
          width: 109,
          height: 106,
          backgroundImage: "url(/characters.png)",
          backgroundPosition: "-121px -126px",
          backgroundRepeat: "no-repeat",
        }}
      />
    );
  } else {
    return (
      <div
        style={{
          width: 109,
          height: 64,
          backgroundImage: "url(/characters.png)",
          backgroundPosition: "-230px -126px",
          backgroundRepeat: "no-repeat",
          scale: "2.7",
          zIndex: 10,
        }}
      />
    );
  }
};

export default Player;
