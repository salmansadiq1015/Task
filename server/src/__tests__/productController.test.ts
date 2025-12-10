/// <reference types="jest" />
import { Request, Response } from "express";
import {
  getProducts,
  getProduct,
  createProduct,
} from "../controllers/productController";
import Product from "../models/Product";

// Mock the Product model
jest.mock("../models/Product");

describe("Product Controller", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = {};
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    jest.clearAllMocks();
  });

  describe("getProducts", () => {
    it("should return all products", async () => {
      const mockProducts = [
        {
          _id: "1",
          name: "Test Product",
          price: 99.99,
          availability: "In Stock",
        },
      ];

      (Product.find as jest.Mock).mockReturnValue({
        sort: jest.fn().mockResolvedValue(mockProducts),
      });

      await getProducts(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: true,
        count: 1,
        data: mockProducts,
      });
    });
  });

  describe("getProduct", () => {
    it("should return a single product", async () => {
      const mockProduct = {
        _id: "1",
        name: "Test Product",
        price: 99.99,
        availability: "In Stock",
      };

      mockRequest.params = { id: "1" };
      (Product.findById as jest.Mock).mockResolvedValue(mockProduct);

      await getProduct(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: true,
        data: mockProduct,
      });
    });

    it("should return 404 if product not found", async () => {
      mockRequest.params = { id: "nonexistent" };
      (Product.findById as jest.Mock).mockResolvedValue(null);

      await getProduct(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: false,
        message: "Product not found",
      });
    });
  });
});
