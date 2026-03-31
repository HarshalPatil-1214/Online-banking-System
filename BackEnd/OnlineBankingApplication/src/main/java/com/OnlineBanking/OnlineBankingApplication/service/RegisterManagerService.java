package com.OnlineBanking.OnlineBankingApplication.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.OnlineBanking.OnlineBankingApplication.entity.ManagerEntity;
import com.OnlineBanking.OnlineBankingApplication.repository.RegisterManagerRepo;

@Service
public class RegisterManagerService {

    @Autowired
    private RegisterManagerRepo repo;

    public ResponseEntity<String> managerSave(ManagerEntity manager) {

        if (repo.existsByEmailId(manager.getEmailId())) {
            return ResponseEntity.ok("Manager already exists with this email");
        }

        repo.save(manager);
        return ResponseEntity.ok("inserted") ;
    }

    // public List<AllManagerDto> getAllManager()
    // {
    //     List<ManagerEntity> list = repo.findAll();
    //     List<AllManagerDto> allManagerDto=list.stream()
    //     .map(x->{
    //         AllManagerDto dto= new AllManagerDto();
    //         dto.setName(x.getName());
    //         System.out.println(".............."+ x.getName());
    //         return dto;
    //     })
    //     .sorted((a,b)->a.getName().compareTo(b.getName()))
    //     .collect(Collectors.toList());

    //     return allManagerDto;

    // }
    public List<ManagerEntity> getManagers()
    {
        return repo.findAll();
    }

    public String getBankNameFromManagerEmail(String email) 
    {

        String bankName = repo.findBankNameByManagerEmail(email);

        if (bankName == null) {
            throw new RuntimeException("Manager or Bank not found");
        }

        return bankName;
    }
}

