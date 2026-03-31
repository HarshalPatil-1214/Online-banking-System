package com.OnlineBanking.OnlineBankingApplication.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;
import com.OnlineBanking.OnlineBankingApplication.repository.ManagerLoginRepo;

@Service
public class ManagerLoginService {
    
    @Autowired
    public ManagerLoginRepo managerLoginRepo;

    public Boolean loginManager(ManagerEntity managerlogin){
          Optional<ManagerEntity> manager= managerLoginRepo.findByEmailIdAndPassword(
               managerlogin.getEmailId() , managerlogin.getPassword());

          return !manager.isEmpty();
    }
}
