"use strict";
import fs from "fs/promises";
import { exit } from "process";
async function createFile(file) {
  try {
    await fs.access(file);
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.writeFile(file, "{}");
    } else {
      console.error("Error:", err);
      process.exit(1);
    }
  }
}
createFile("example.txt");
async function writeFile(file, content) {
  try {
    await fs.writeFile(file, content);
  } catch (err) {
    console.error("Error:", err);
    exit(1);
  }
}
async function addElement(element, file) {
  const content = await fs.readFile(file);
  if (content === "{}") {
    const jsonelement = JSON.stringify(element);
    console.log(jsonelement);
    await fs.writeFile(file, jsonelement);
  } else {
    const content = await fs.readFile(file);
    const jsonContent = JSON.parse(content);
    for (const key in element) {
      if (jsonContent.hasOwnProperty(key)) {
        jsonContent[key] = element[key];
      } else {
        jsonContent[key] = element[key];
      }
    }
    console.log(jsonContent);
    await fs.writeFile(file, JSON.stringify(jsonContent));
  }
}
async function readDirectory() {
  try {
    const directoryPath = process.argv[2] || "./";
    const toto = process.argv[3];
    const files = await fs.readdir(directoryPath);
    const newNames = [];
    var soft = 0;
    var beer = 0;
    var water = 0;
    var wine = 0;
    var veganOrVeggies = 0;
    var carnivores = 0;
    var fishes = 0;
    var omnivores = 0;
    var packOfBeer = 0;
    var wineBottles = 0;
    var waterBottles = 0;
    var softBottles = 0;
    var eggplants;
    var mushrooms;
    var hummus;
    var courgettes;
    var burgers;
    var sardines;
    var kebabs;
    var potatoes;
    var yes = 0;
    var newObj = {};
    for (const file of files) {
      if (file !== toto) {
        const content = await fs.readFile(directoryPath + "/" + file, { encoding: "utf8" });
        const jsonContent = JSON.parse(content);
        if (jsonContent.answer === "yes") {
          yes++;
          switch (jsonContent.drink) {
            case "soft":
              soft++;
              break;
            case "beer":
              beer++;
              break;
            case "wine":
              wine++;
              break;
            case "water":
              water++;
              break;
          }
          switch (jsonContent.food) {
            case "vegan":
              veganOrVeggies++;
              break;
            case "veggie":
              veganOrVeggies++;
              break;
            case "carnivore":
              carnivores++;
              break;
            case "fish":
              fishes++;
              break;
            case "everything":
              omnivores++;
              break;
          }
          const splitted = file.split(".");
          const names = splitted[0].replace("_", " ");
          const toReturn = names.split(" ");
          const toto = toReturn[1] + " " + toReturn[0];
          newNames.push(toto);
        }
      }
    }
    if (yes === 0) {
      console.log("No one is coming.");
      writeFile(directoryPath + "/" + toto, "output file not found");
      exit(0);
    }
    waterBottles = Math.ceil(water / 4);
    wineBottles = Math.ceil(wine / 4);
    softBottles = Math.ceil(soft / 4);
    packOfBeer = Math.ceil(beer / 6);
    eggplants = Math.ceil((1 * veganOrVeggies) / 3);
    courgettes = Math.ceil((1 * veganOrVeggies) / 3);
    mushrooms = Math.ceil((3 * veganOrVeggies) / 3);
    hummus = Math.ceil((1 * veganOrVeggies) / 3);
    burgers = carnivores;
    sardines = fishes;
    kebabs = omnivores;
    potatoes = yes;
    if (packOfBeer !== 0) {
      newObj["6-packs-beers"] = packOfBeer;
    }
    if (wineBottles !== 0) {
      newObj["wine-bottles"] = wineBottles;
    }
    if (waterBottles !== 0) {
      newObj["water-bottles"] = waterBottles;
    }
    if (softBottles !== 0) {
      newObj["soft-bottles"] = softBottles;
    }
    if (eggplants !== 0) {
      newObj["eggplants"] = eggplants;
    }
    if (mushrooms !== 0) {
      newObj["mushrooms"] = mushrooms;
    }
    if (hummus !== 0) {
      newObj["hummus"] = hummus;
    }
    if (courgettes !== 0) {
      newObj["courgettes"] = courgettes;
    }
    if (burgers !== 0) {
      newObj["burgers"] = burgers;
    }
    if (sardines !== 0) {
      newObj["sardines"] = sardines;
    }
    if (kebabs !== 0) {
      newObj["kebabs"] = kebabs;
    }
    if (potatoes !== 0) {
      newObj["potatoes"] = potatoes;
    }
    var repertoire = toto;
    await createFile(repertoire);
    await addElement(newObj, repertoire);
  } catch (err) {
    console.error("Error reading the directory:", err);
  }
}
readDirectory();