package com.OnlineBanking.OnlineBankingApplication.DTO;

import lombok.Data;
import lombok.RequiredArgsConstructor;
@RequiredArgsConstructor
@Data
public class CustomerEntityDto {
    
    private String accountNumber;
    private String name;
    private int age;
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

  
}