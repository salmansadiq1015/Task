import axios from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";
const TOKEN_COOKIE_NAME = "token";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include JWT token in headers
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = Cookies.get(TOKEN_COOKIE_NAME);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (!error.response) {
      error.userMessage =
        "Network error. Please check your connection and try again.";
      return Promise.reject(error);
    }

    // Handle API errors with user-friendly messages
    const status = error.response.status;
    const data = error.response.data;

    switch (status) {
      case 404:
        error.userMessage =
          data?.message ||
          "The requested resource was not found. Please check the URL.";
        break;
      case 401:
        // Clear token on 401 (unauthorized)
        if (typeof window !== "undefined") {
          Cookies.remove("token", { path: "/" });
        }
        error.userMessage =
          data?.message ||
          "Invalid credentials. Please check your email and password.";
        break;
      case 403:
        error.userMessage =
          data?.message || "You don't have permission to perform this action.";
        break;
      case 400:
        error.userMessage =
          data?.message || "Invalid request. Please check your input.";
        break;
      case 500:
        error.userMessage = "Server error. Please try again later.";
        break;
      default:
        error.userMessage =
          data?.message || "An unexpected error occurred. Please try again.";
    }

    return Promise.reject(error);
  }
);

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  availability: "In Stock" | "Out of Stock";
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  role: "Admin" | "Customer";
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token?: string; // JWT token
  };
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  data: Product[];
}

export interface ProductResponse {
  success: boolean;
  data: Product;
}

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>("/v1/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  getMe: async (): Promise<{ success: boolean; data: User }> => {
    const response = await api.get<{ success: boolean; data: User }>(
      "/v1/auth/me"
    );
    return response.data;
  },

  logout: async (): Promise<{ success: boolean; message: string }> => {
    const response = await api.post<{ success: boolean; message: string }>(
      "/v1/auth/logout"
    );
    return response.data;
  },
};

// Products API
export const productsAPI = {
  getAll: async (): Promise<ProductsResponse> => {
    const response = await api.get<ProductsResponse>("/v1/products");
    return response.data;
  },

  getById: async (id: string): Promise<ProductResponse> => {
    const response = await api.get<ProductResponse>(`/v1/products/${id}`);
    return response.data;
  },

  create: async (product: {
    name: string;
    description: string;
    price: number;
    image: string;
    availability?: "In Stock" | "Out of Stock";
  }): Promise<ProductResponse> => {
    const response = await api.post<ProductResponse>("/v1/products", product);
    return response.data;
  },
};

export default api;
