export const getArchitects = () => {
  const architects = Array.from(document.getElementsByTagName("a"));
  const allElements = Array.from(document.body.getElementsByTagName("*"));

  const nonArchitects = allElements.filter(
    (element) => element.tagName.toLowerCase() !== "a"
  );

  return [architects, nonArchitects];
};


export const getClassical = () => {
  const architects = Array.from(document.getElementsByTagName("a"));

  const classical = architects.filter((element) =>
    element.classList.contains("classical")
  );

  const nonClassical = architects.filter(
    (element) => !element.classList.contains("classical")
  );

  return [classical, nonClassical];
};


export const getActive = () => {
  const classicalArchitects = Array.from(
    document.querySelectorAll("a.classical")
  );

  const active = classicalArchitects.filter((element) =>
    element.classList.contains("active")
  );

  const nonActive = classicalArchitects.filter(
    (element) => !element.classList.contains("active")
  );

  return [active, nonActive];
};


export const getBonannoPisano = () => {
  const bonanno = document.getElementById("BonannoPisano");

  const activeClassical = Array.from(
    document.querySelectorAll("a.classical.active")
  );

  const others = activeClassical.filter(
    (element) => element.id !== "BonannoPisano"
  );

  return [bonanno, others];
};