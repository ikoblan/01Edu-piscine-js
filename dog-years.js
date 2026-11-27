function dogYears(planet, seconds) {
  const earthYearInSeconds = 31557600
  const dogYearFactor = 7

  const orbitalPeriods = {
    earth: 1.0,
    mercury: 0.2408467,
    venus: 0.61519726,
    mars: 1.8808158,
    jupiter: 11.862615,
    saturn: 29.447498,
    uranus: 84.016846,
    neptune: 164.79132,
  }

  const earthYears = seconds / earthYearInSeconds
  
  const planetDogYears = (earthYears / orbitalPeriods[planet]) * dogYearFactor

  return Math.round(planetDogYears * 100) / 100
}
