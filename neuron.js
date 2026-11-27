function neuron(statements) {
  return statements.reduce((acc, statement) => {
    const match = statement.match(/^(.+): (.+) - Response: (.+)$/);
    if (!match) return acc;

    const [_, type, content, response] = match;
    
    const category = type.toLowerCase();
    
    const topicKey = content
      .toLowerCase()
      .replace(/[?!]/g, '')
      .replace(/ /g, '_');

    if (!acc[category]) {
      acc[category] = {};
    }

    if (!acc[category][topicKey]) {
      const label = category.endsWith('s') ? category.slice(0, -1) : category;
      
      acc[category][topicKey] = {
        [label]: content,
        responses: []
      };
    }

    acc[category][topicKey].responses.push(response);

    return acc;
  }, {});
}