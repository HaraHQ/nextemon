type MonsterView = {
  type: "default" | "battle";
};

const PurpleTabby = ({ type = "default" }: MonsterView) => {
  if (type === "default") {
    return (
      <div
        style={{
          width: 109,
          height: 106,
          backgroundImage: "url(/characters.png)",
          backgroundPosition: "-4px -126px",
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
          backgroundPosition: "-5px -126px",
          backgroundRepeat: "no-repeat",
          scale: "1.5",
        }}
      />
    );
  }
};

export default PurpleTabby;
