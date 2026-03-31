package com.OnlineBanking.OnlineBankingApplication.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.OnlineBanking.OnlineBankingApplication.DTO.CustomerEntityDto;
import com.OnlineBanking.OnlineBankingApplication.entity.CustomerEntity;
import com.OnlineBanking.OnlineBankingApplication.service.CustomerRegisterService;

@RestController
@CrossOrigin(origins="http://localhost:5173/")
public class CustomerRegisterController {

    @Autowired
    private CustomerRegisterService customerRegisterService;

    @PostMapping("/addCustomer")
    public ResponseEntity<String> addCustomer(@RequestBody CustomerEntity customer) {
        return customerRegisterService.customerSave(customer);
    }

    @GetMapping("/getAllBankAccounts")
    public List<CustomerEntity> getAllBankAccounts()
    {
        return customerRegisterService.getAllBankAccounts();
    }

    @GetMapping("/getCustomersByBankName/{bankName}")
    public List<CustomerEntityDto> getCustomersByBankName(@PathVariable String bankName) {

        return customerRegisterService.getCustomersByBankName(bankName);
    }
    @DeleteMapping("/deleteCustomer/{accountNumber}")
    public ResponseEntity<String> deleteCustomer(
            @PathVariable String accountNumber) {

        boolean deleted = customerRegisterService.deleteCustomerByAccountNumber(accountNumber);

        if (deleted) {
            return ResponseEntity.ok("Customer deleted successfully");
        } else {
            return ResponseEntity.status(404).body("Customer not found");
        }
    }

    @PutMapping("/updateCustomer/{accountNumber}")
    public ResponseEntity<String> updateCustomer(
            @PathVariable String accountNumber,
            @RequestBody CustomerEntityDto dto) {

        String response = customerRegisterService.updateCustomerByAccountNumber(accountNumber, dto);
        return ResponseEntity.ok(response);
    }
}
