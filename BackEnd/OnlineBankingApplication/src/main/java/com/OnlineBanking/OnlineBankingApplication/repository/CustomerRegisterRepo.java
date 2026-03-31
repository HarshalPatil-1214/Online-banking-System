package com.OnlineBanking.OnlineBankingApplication.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.OnlineBanking.OnlineBankingApplication.entity.CustomerEntity;

@Repository
public interface CustomerRegisterRepo extends JpaRepository<CustomerEntity, String> {

    Optional<CustomerEntity> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT MAX(c.accountNumber) FROM CustomerEntity c")
    String findLastAccountNumber();

    List<CustomerEntity> findByBankNameIgnoreCase(String bankName);

    public CustomerEntity findByName(String bankName);

    @Modifying
    void deleteByAccountNumber(String accountNumber);

    public boolean existsByAccountNumber(String accountNumber);

    Optional<CustomerEntity> findByAccountNumber(String accountNumber);


}