package com.OnlineBanking.OnlineBankingApplication.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class CustomerEntity {
    
    @Id
    @Column(name = "account_number", length = 10, nullable = false, unique = true)
    private String accountNumber;


    private String name;
    private int age;

    @Column(name = "email_id", nullable = false, unique = true)
    private String email;

    private String password;
    private String bankName;
    private String bankIFSC;
    private String gender;
    private String contact;
    private String city;
    private String pincode;
    private String street;
    private String accType;

    public CustomerEntity() {
    }
}
