package com.shopeasy.servlet;

import com.shopeasy.dao.ProductDAO;
import com.shopeasy.model.Product;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

@WebServlet("/products")
public class ProductServlet extends HttpServlet {
    
    private ProductDAO productDAO;
    
    @Override
    public void init() {
        productDAO = new ProductDAO();
    }
    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        PrintWriter out = response.getWriter();
        
        String category = request.getParameter("category");
        List<Product> products;
        
        if (category != null && !category.isEmpty()) {
            // Get products by category
            products = productDAO.getProductsByCategory(category);
        } else {
            // Get all products
            products = productDAO.getAllProducts();
        }
        
        // Convert to JSON manually (simple approach)
        StringBuilder json = new StringBuilder("[");
        for (int i = 0; i < products.size(); i++) {
            Product p = products.get(i);
            json.append("{");
            json.append("\"productId\":").append(p.getProductId()).append(",");
            json.append("\"productName\":\"").append(p.getProductName()).append("\",");
            json.append("\"description\":\"").append(p.getDescription()).append("\",");
            json.append("\"price\":").append(p.getPrice()).append(",");
            json.append("\"stockQuantity\":").append(p.getStockQuantity()).append(",");
            json.append("\"category\":\"").append(p.getCategory()).append("\",");
            json.append("\"imageUrl\":\"").append(p.getImageUrl()).append("\"");
            json.append("}");
            
            if (i < products.size() - 1) {
                json.append(",");
            }
        }
        json.append("]");
        
        out.print(json.toString());
        out.flush();
    }
}