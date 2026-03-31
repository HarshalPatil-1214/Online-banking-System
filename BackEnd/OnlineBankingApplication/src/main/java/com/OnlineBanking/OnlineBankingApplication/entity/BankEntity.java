package com.OnlineBanking.OnlineBankingApplication.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table
@Data

public class BankEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "bank_id")
    private Long bankId;

    @Column(name = "email_id", nullable = false, unique = true)
    private String email;

    private String name;
    private String code;
    private String manager;
    private String address;
    private String contact;
    private String country;
    private String currency;



}
