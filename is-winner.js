export async function isWinner(country) {
  try {
    const countryInfo = await db.getWinner(country);

    const results = await db.getResults(countryInfo.id);

    if (countryInfo.continent !== 'Europe') {
      return `${country} is not what we are looking for because of the continent`;
    }

    if (results.length < 3) {
      return `${country} is not what we are looking for because of the number of times it was champion`;
    }

    const years = results.map(r => r.year).join(', ');
    const scores = results.map(r => r.score).join(', ');

    return `${country} won the FIFA World Cup in ${years} winning by ${scores}`;

  } catch (error) {
    return `${country} never was a winner`;
  }
}