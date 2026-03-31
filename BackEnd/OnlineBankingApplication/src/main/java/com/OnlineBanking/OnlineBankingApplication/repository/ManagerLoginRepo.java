package com.OnlineBanking.OnlineBankingApplication.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;

@Repository
public interface ManagerLoginRepo extends JpaRepository<ManagerEntity, Long>{


    public Optional<ManagerEntity> findByEmailIdAndPassword(String emailId, String password);
    
}
