package com.OnlineBanking.OnlineBankingApplication.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.OnlineBanking.OnlineBankingApplication.entity.AdminLogin;
import com.OnlineBanking.OnlineBankingApplication.repository.AdminLoginRepo;

@Service
public class AdminLoginService {

    @Autowired
    public AdminLoginRepo adminLoginRepo;

    public List<AdminLogin> getAllAdmins()
    {
        return adminLoginRepo.findAll();
    }

    //AdminLogin 

    public Boolean loginAdmin(AdminLogin adminlogin)
    {
          Optional<AdminLogin> admin= adminLoginRepo.findByEmailIdAndPassword(
               adminlogin.getEmailId() , adminlogin.getPassword());

          return !admin.isEmpty();
    }

    
}
