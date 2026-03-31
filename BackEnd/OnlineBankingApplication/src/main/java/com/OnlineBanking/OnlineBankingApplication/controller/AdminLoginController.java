package com.OnlineBanking.OnlineBankingApplication.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.OnlineBanking.OnlineBankingApplication.entity.AdminLogin;
import com.OnlineBanking.OnlineBankingApplication.service.AdminLoginService;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
public class AdminLoginController {

    @Autowired
    AdminLoginService adminLoginService;

    @PostMapping("/adminLogin")
    public Boolean addAdmin(@RequestBody AdminLogin admin)
    {
        return adminLoginService.loginAdmin(admin);
    }

    
}