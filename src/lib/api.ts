/**
 * 统一的 API 请求工具类
 * 专为对接 Java Spring Boot 后端设计
 */

// 基础 URL，开发环境下通过 vite.config.ts 代理到 http://localhost:8080
const BASE_URL = '/api/v1';

// 获取请求头，自动携带 JWT Token
const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  // 假设登录后将 token 存在 localStorage 中
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// 统一处理响应
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    if (response.status === 401) {
      // 处理未授权，例如 token 过期
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/'; // 强制跳转到登录页
    }
    
    // 尝试解析 Spring Boot 的标准错误响应 (如 @ControllerAdvice 返回的 JSON)
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || `请求失败，状态码: ${response.status}`);
  }
  
  // 处理 204 No Content 等空响应
  const text = await response.text();
  return text ? JSON.parse(text) : ({} as T);
};

export const api = {
  /**
   * 发送 GET 请求
   * @param endpoint 接口路径，如 '/users'
   * @param params URL 参数对象
   */
  async get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
    const url = new URL(BASE_URL + endpoint, window.location.origin);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    const response = await fetch(url.pathname + url.search, {
      method: 'GET',
      headers: getHeaders(),
    });
    return handleResponse<T>(response);
  },

  /**
   * 发送 POST 请求 (@RequestBody 接收)
   */
  async post<T>(endpoint: string, data?: any): Promise<T> {
    const response = await fetch(BASE_URL + endpoint, {
      method: 'POST',
      headers: getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(response);
  },

  /**
   * 发送 PUT 请求 (@RequestBody 接收)
   */
  async put<T>(endpoint: string, data?: any): Promise<T> {
    const response = await fetch(BASE_URL + endpoint, {
      method: 'PUT',
      headers: getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });
    return handleResponse<T>(response);
  },

  /**
   * 发送 DELETE 请求
   */
  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(BASE_URL + endpoint, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse<T>(response);
  }
};
