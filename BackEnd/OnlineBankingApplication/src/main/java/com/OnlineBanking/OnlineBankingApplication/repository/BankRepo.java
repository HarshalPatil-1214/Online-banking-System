package com.OnlineBanking.OnlineBankingApplication.repository;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.OnlineBanking.OnlineBankingApplication.entity.BankEntity;

@Repository
public interface BankRepo extends JpaRepository<BankEntity, Long> {

    Optional<BankEntity> findByEmail(String email);

    BankEntity findByName(String bankName);

    boolean existsByEmail(String email);
}
