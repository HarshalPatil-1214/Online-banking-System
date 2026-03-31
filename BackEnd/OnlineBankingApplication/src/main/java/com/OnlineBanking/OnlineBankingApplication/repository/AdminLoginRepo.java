package com.OnlineBanking.OnlineBankingApplication.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.OnlineBanking.OnlineBankingApplication.entity.AdminLogin;

@Repository
public interface AdminLoginRepo extends JpaRepository<AdminLogin, String> {

    public Optional<AdminLogin> findByEmailIdAndPassword(String emailId, String password);
    
}
