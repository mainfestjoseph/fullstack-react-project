const BASE = process.env.REACT_APP_API_URL || '';

async function request(path, options = {}){
  const url = BASE + path;
  const headers = options.headers || {};
  const token = localStorage.getItem('shop_token');
  if(token) headers['Authorization'] = `Bearer ${token}`;
  if(options.body && !(options.body instanceof FormData)){
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }
  const res = await fetch(url, { ...options, headers });
  if(!res.ok){
    const text = await res.text();
    try{
      const data = JSON.parse(text);
      throw new Error(data.message || JSON.stringify(data) || res.statusText);
    }catch{
      throw new Error(text || res.statusText);
    }
  }
  const contentType = res.headers.get('content-type') || '';
  if(contentType.includes('application/json')) return res.json();
  return res.text();
}



export default {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  delete: (path) => request(path, { method: 'DELETE' })
};


export { request };