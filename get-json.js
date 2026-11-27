export async function getJSON(path, params) {
  let url = path;

  if (params && Object.keys(params).length > 0) {
    const searchParams = new URLSearchParams(params);
    url += (url.includes('?') ? '&' : '?') + searchParams.toString();
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const body = await response.json();

  if (body.error) {
    throw new Error(body.error);
  }

  return body.data !== undefined ? body.data : body;
}