function RNA(dnaStrand) {
  const map = {
    G: "C",
    C: "G",
    T: "A",
    A: "U"
  };

  let result = "";

  for (let i = 0; i < dnaStrand.length; i++) {
    const base = dnaStrand[i];

    if (!map[base]) {
      throw new Error("Invalid DNA base detected");
    }

    result += map[base];
  }

  return result;
}


function DNA(rnaStrand) {
  const map = {
    C: "G",
    G: "C",
    A: "T",
    U: "A"
  };

  let result = "";

  for (let i = 0; i < rnaStrand.length; i++) {
    const base = rnaStrand[i];

    if (!map[base]) {
      throw new Error("Invalid RNA base detected");
    }

    result += map[base];
  }

  return result;
}