package com.OnlineBanking.OnlineBankingApplication.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "manager_entity")
@Data
public class ManagerEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "manager_id")
    private Long managerId;

    @Column(name = "email_id", nullable = false, unique = true)
    private String emailId;

    private String name;
    private String password;
    private String gender;
    private String contact;
    private int age;
    private String city;
    private String pincode;
    private String street;
}
