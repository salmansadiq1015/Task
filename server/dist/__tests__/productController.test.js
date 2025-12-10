"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const productController_1 = require("../controllers/productController");
const Product_1 = __importDefault(require("../models/Product"));
// Mock the Product model
jest.mock("../models/Product");
describe("Product Controller", () => {
    let mockRequest;
    let mockResponse;
    let mockNext;
    beforeEach(() => {
        mockRequest = {};
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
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
            Product_1.default.find.mockReturnValue({
                sort: jest.fn().mockResolvedValue(mockProducts),
            });
            await (0, productController_1.getProducts)(mockRequest, mockResponse, mockNext);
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
            Product_1.default.findById.mockResolvedValue(mockProduct);
            await (0, productController_1.getProduct)(mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: true,
                data: mockProduct,
            });
        });
        it("should return 404 if product not found", async () => {
            mockRequest.params = { id: "nonexistent" };
            Product_1.default.findById.mockResolvedValue(null);
            await (0, productController_1.getProduct)(mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(404);
            expect(mockResponse.json).toHaveBeenCalledWith({
                success: false,
                message: "Product not found",
            });
        });
    });
});
//# sourceMappingURL=productController.test.js.map