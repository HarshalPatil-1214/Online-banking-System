package com.OnlineBanking.OnlineBankingApplication.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;
import com.OnlineBanking.OnlineBankingApplication.service.RegisterManagerService;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
public class RegisterManagerController {

    @Autowired
    private RegisterManagerService registerManagerService;

    @PostMapping("/addManager")
    public ResponseEntity<String> addManager(@RequestBody ManagerEntity manager) {

        registerManagerService.managerSave(manager);
        return ResponseEntity.ok("saved");
    }

    // @GetMapping("/getAllManagers")
    // public List<AllManagerDto> getAllManager()
    // {
    //     return registerManagerService.getAllManager();
    // }

    @GetMapping("/getAllManagers")
    public List<ManagerEntity> getManagers()
    {
        return registerManagerService.getManagers();
    }
    
    @GetMapping("/getBankNameFromManagerEmail")
    public ResponseEntity<String> getBankNameFromManagerEmail(@RequestParam String email) 
    {

        String bankName = registerManagerService.getBankNameFromManagerEmail(email);
        return ResponseEntity.ok(bankName);
    }

}

