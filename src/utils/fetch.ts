export type IFetchOptions = {
  params?: Record<string, string>,
  query?: Record<string, string>,
  headers?: Record<string, string>,
  body?: any,
  method?: string,
}

const prefix = "";

const parseJSON = (response: any) => {
  let data = {};
  try {
    data = JSON.parse(response && response.responseText || response);
  } catch (error) {
    data = response.toString();
  }
  return data;
};

const responseInterceptor = (response: any) => {
  const data = {
    statusCode: response.status,
    ok: response.ok,
  };

  return new Promise(resolve => response.text()
    .then((res: any) => resolve({
      ...data,
      json: response.status === 302 ? {} : parseJSON(res),
    }))
    .catch((error: any) => resolve({ ...data, json: error })),
  );
};


const customFetch = async (endpoint: string, options?: IFetchOptions): Promise<any> => {
  try {
    const token = await window.shopify.idToken();
    
    const defaultHeaders = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    let queryString = '';

    if (options?.query) {
      const { query } = options;
      Object.keys(query).forEach(key => query[key] === undefined && delete query[key]);
      
      const searchParams = new URLSearchParams(query);
      queryString = `?${searchParams.toString()}`;
    }

    return new Promise((resolve, reject) => {
      fetch(`${prefix}${endpoint}${queryString}`, {
        ...(options || {}),
        headers: {
          ...defaultHeaders,
          ...(options?.headers || {}),
        },
      })
        .then(responseInterceptor)
        .then((response: any) => {
          if (response.ok) {
            return resolve(response.json);
          }
          
          return reject(response.json);
        })
        .catch((error: any) => {
          console.error('Network/Request Error:', error);
          reject(new Error(error.message || 'Network Error'));
        });
    });
  } catch (error) {
    console.error('Token/Setup Error:', error);
    return Promise.reject(error);
  }
};

const _get = (endpoint: string, options?: IFetchOptions) => customFetch(endpoint, {
  ...options,
  method: 'GET',
});

const _post = (endpoint: string, options?: IFetchOptions) => customFetch(endpoint, {
  ...options,
  method: 'POST',
});

const _put = (endpoint: string, options?: IFetchOptions) => customFetch(endpoint, {
  ...options,
  method: 'PUT',
});

const _patch = (endpoint: string, options?: IFetchOptions) => customFetch(endpoint, {
  ...options,
  method: 'PATCH',
});

const _delete = (endpoint: string, options?: IFetchOptions) => customFetch(endpoint, {
  ...options,
  method: 'DELETE',
});


export const fetchFunction = {
  get: _get,
  post: _post,
  put: _put,
  patch: _patch,
  delete: _delete,
};