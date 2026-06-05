const Sand1 = () => {
  return (
    <div
      style={{
        width: 110,
        height: 110,
        backgroundImage: "url(/tile.jpg)",
        backgroundPosition: "-642px -77px",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

const Sand2 = () => {
  return (
    <div
      style={{
        width: 110,
        height: 110,
        backgroundImage: "url(/tile.jpg)",
        backgroundPosition: "-642px -194px",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
};

export default {
  Sand1,
  Sand2,
};
