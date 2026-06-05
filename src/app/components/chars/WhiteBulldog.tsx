type MonsterView = {
  type: "default" | "battle";
};

const WhiteBulldog = ({ type = "default" }: MonsterView) => {
  if (type === "default") {
    return (
      <div
        style={{
          width: 109,
          height: 106,
          backgroundImage: "url(/characters.png)",
          backgroundPosition: "-241px -3px",
          backgroundRepeat: "no-repeat",
        }}
      />
    );
  } else {
    return (
      <div
        style={{
          width: 102,
          height: 106,
          backgroundImage: "url(/characters.png)",
          backgroundPosition: "-241px -3px",
          backgroundRepeat: "no-repeat",
          scale: "1.5",
        }}
      />
    );
  }
};

export default WhiteBulldog;
