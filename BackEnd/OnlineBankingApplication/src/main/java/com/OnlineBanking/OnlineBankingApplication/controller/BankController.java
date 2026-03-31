package com.OnlineBanking.OnlineBankingApplication.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.OnlineBanking.OnlineBankingApplication.entity.BankEntity;
import com.OnlineBanking.OnlineBankingApplication.service.BankService;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
public class BankController {

    @Autowired
    private BankService bankService;

    @PostMapping("/addBank")
    public ResponseEntity<String> addBank(@RequestBody BankEntity bank) {

        bankService.bankSave(bank);
        return ResponseEntity.ok("inserted");
    }

    @GetMapping("/getAllBanks")
    public List<BankEntity> getAllBanks()
    {
        return bankService.getAllBanks();
    }

    @GetMapping("/getIFSCFromBankName/{name}")
    public ResponseEntity<String> getIFSCFromBankName(@PathVariable String name ) 
    {

        String bankIFSC = bankService.getIFSCFromBankName(name);
        return ResponseEntity.ok(bankIFSC);
    }
}
