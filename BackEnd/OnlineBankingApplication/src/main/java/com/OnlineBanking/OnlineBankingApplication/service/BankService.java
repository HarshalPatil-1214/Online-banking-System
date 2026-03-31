package com.OnlineBanking.OnlineBankingApplication.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.OnlineBanking.OnlineBankingApplication.entity.BankEntity;
import com.OnlineBanking.OnlineBankingApplication.repository.BankRepo;

@Service
public class BankService {

    @Autowired
    private BankRepo bankrepo;

    public ResponseEntity<String> bankSave(BankEntity bank) {

        if (bankrepo.existsByEmail(bank.getEmail())) {
            return ResponseEntity.ok("Bank already exists with this email");
        }

        bankrepo.save(bank);
        return ResponseEntity.ok("inserted") ;
    }

    public List<BankEntity> getAllBanks()
    {
        return bankrepo.findAll();
    }

    public String getIFSCFromBankName(String bankName) 
    {
        BankEntity bank=bankrepo.findByName(bankName);

        System.out.println("Bank IFSC Code....!"+bank.getCode());

        return bank.getCode();
    }

}
