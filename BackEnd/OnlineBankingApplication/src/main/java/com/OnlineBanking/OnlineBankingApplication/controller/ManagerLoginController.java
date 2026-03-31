package com.OnlineBanking.OnlineBankingApplication.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;
import com.OnlineBanking.OnlineBankingApplication.service.ManagerLoginService;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
public class ManagerLoginController {
    @Autowired
    public ManagerLoginService managerLoginService;

    @PostMapping("/managerLogin")
    public Boolean ManagerLogin(@RequestBody ManagerEntity manager)
    {
        System.out.println("Frontend Data Recieved........!"+manager);
        return managerLoginService.loginManager(manager);
    }
}
