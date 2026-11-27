export async function queryServers(serverName, q) {
  const primary = getJSON(`/${serverName}?q=${q}`);
  const backup = getJSON(`/${serverName}_backup?q=${q}`);

  return Promise.race([primary, backup]);
}

export async function gougleSearch(q) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('timeout')), 80);
  });

  const searchTask = (async () => {
    const [web, image, video] = await Promise.all([
      queryServers('web', q),
      queryServers('image', q),
      queryServers('video', q)
    ]);

    return { web, image, video };
  })();

  return Promise.race([searchTask, timeout]);
}