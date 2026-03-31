package com.OnlineBanking.OnlineBankingApplication.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;

@Repository
public interface RegisterManagerRepo extends JpaRepository<ManagerEntity, Long> {

    Optional<ManagerEntity> findByEmailId(String emailId);

    boolean existsByEmailId(String emailId);


    //Jpql query for get bank name  by manager  email
    @Query(
        value = """
                SELECT b.name
                FROM bank_entity b
                INNER JOIN manager_entity m
                ON b.manager = m.name
                WHERE m.email_id = :email
                """,
        nativeQuery = true
    )
    String findBankNameByManagerEmail(@Param("email") String email);


}
