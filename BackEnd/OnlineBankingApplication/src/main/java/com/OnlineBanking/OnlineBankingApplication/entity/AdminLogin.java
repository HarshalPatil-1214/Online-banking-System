package com.OnlineBanking.OnlineBankingApplication.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class AdminLogin {
     
    @Id
    private String emailId;
    private String password;

}