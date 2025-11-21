const API_BASE_URL = 'http://localhost:8002/api';

// Função auxiliar para fazer requisições
const request = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('token');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    
    // Tentar fazer parse do JSON, mas se falhar, retornar texto
    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }
    
    if (!response.ok) {
      throw new Error(data.message || data.error || 'Erro na requisição');
    }
    
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error('Erro de conexão. Verifique se o servidor está rodando.');
    }
    throw error;
  }
};

// Autenticação
export const login = async (email, password) => {
  return request('/login', {
    method: 'POST',
    body: { email, password },
  });
};

export const registerUser = async (userData) => {
  return request('/register-user', {
    method: 'POST',
    body: userData,
  });
};

// Produtos
export const getProducts = async () => {
  return request('/products');
};

export const getProduct = async (id) => {
  return request(`/products/${id}`);
};

export const registerProduct = async (productData) => {
  return request('/register-product', {
    method: 'POST',
    body: productData,
  });
};

export const updateProduct = async (id, productData) => {
  return request(`/update-product/${id}`, {
    method: 'PUT',
    body: productData,
  });
};

export const deleteProduct = async (id) => {
  return request(`/delete-product/${id}`, {
    method: 'DELETE',
  });
};

