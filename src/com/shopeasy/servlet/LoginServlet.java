package com.shopeasy.servlet;

import com.shopeasy.dao.UserDAO;
import com.shopeasy.model.User;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;

@WebServlet("/login")
public class LoginServlet extends HttpServlet {
    
    private UserDAO userDAO;
    
    @Override
    public void init() {
        userDAO = new UserDAO();
    }
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // Get login credentials
        String username = request.getParameter("username");
        String password = request.getParameter("password");
        
        // Authenticate user
        User user = userDAO.loginUser(username, password);
        
        if (user != null) {
            // Login successful - create session
            HttpSession session = request.getSession();
            session.setAttribute("user", user);
            session.setAttribute("userId", user.getUserId());
            session.setAttribute("username", user.getUsername());
            
            // Redirect to products page
            response.sendRedirect("products.html");
        } else {
            // Login failed
            response.sendRedirect("login.html?error=Invalid username or password!");
        }
    }
}