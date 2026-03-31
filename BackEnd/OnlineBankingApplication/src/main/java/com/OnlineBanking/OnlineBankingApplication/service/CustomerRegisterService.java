package com.OnlineBanking.OnlineBankingApplication.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.OnlineBanking.OnlineBankingApplication.DTO.CustomerEntityDto;
import com.OnlineBanking.OnlineBankingApplication.entity.CustomerEntity;
import com.OnlineBanking.OnlineBankingApplication.repository.CustomerRegisterRepo;

import jakarta.transaction.Transactional;

@Service
public class CustomerRegisterService {

    @Autowired
    private CustomerRegisterRepo customerrepo;

    public ResponseEntity<String> customerSave(CustomerEntity customer) {

        if (customerrepo.existsByEmail(customer.getEmail())) {
            return ResponseEntity.ok("Customer already exists with this email");
        }

        String lastAcc = customerrepo.findLastAccountNumber();

        String newAcc;
        if (lastAcc == null) {
            newAcc = "0000000001";
        } else {
            long next = Long.parseLong(lastAcc) + 1;
            newAcc = String.format("%010d", next);
        }
        customer.setAccountNumber(newAcc);

        customerrepo.save(customer);
        return ResponseEntity.ok("inserted");
    }

    public List<CustomerEntity> getAllBankAccounts()
    {
        return customerrepo.findAll();
    } 

    public List<CustomerEntityDto> getCustomersByBankName(String bankName) {

        List<CustomerEntity> customers = customerrepo.findByBankNameIgnoreCase(bankName);

        if (customers.isEmpty()) {
            throw new RuntimeException("No customers found for bank: " + bankName);
        }

        List<CustomerEntityDto> dtoList = new ArrayList<>();

        for (CustomerEntity entity : customers) {

            CustomerEntityDto dto = new CustomerEntityDto();
            dto.setAccountNumber(entity.getAccountNumber());
            dto.setName(entity.getName());
            dto.setAge(entity.getAge());
            dto.setEmail(entity.getEmail());
            dto.setPassword(entity.getPassword());
            dto.setBankName(entity.getBankName());
            dto.setBankIFSC(entity.getBankIFSC());
            dto.setGender(entity.getGender());
            dto.setContact(entity.getContact());
            dto.setCity(entity.getCity());
            dto.setPincode(entity.getPincode());
            dto.setStreet(entity.getStreet());
            dto.setAccType(entity.getAccType());

            dtoList.add(dto);
        }

        return dtoList;
    }

    @Transactional
    public boolean deleteCustomerByAccountNumber(String accountNumber) {

        if (!customerrepo.existsByAccountNumber(accountNumber)) {
            return false; // customer not found
        }

        customerrepo.deleteByAccountNumber(accountNumber);
        return true;
    }


    public String updateCustomerByAccountNumber(String accountNumber, CustomerEntityDto updatedData) {

        CustomerEntity existingCustomer = customerrepo
                .findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Customer not found with account number: " + accountNumber));

        // update only required fields
            existingCustomer.setName(updatedData.getName());
            existingCustomer.setAge(updatedData.getAge());
            existingCustomer.setEmail(updatedData.getEmail());
            existingCustomer.setPassword(updatedData.getPassword());
            existingCustomer.setBankName(updatedData.getBankName());
            existingCustomer.setBankIFSC(updatedData.getBankIFSC());
            existingCustomer.setGender(updatedData.getGender());
            existingCustomer.setContact(updatedData.getContact());
            existingCustomer.setCity(updatedData.getCity());
            existingCustomer.setPincode(updatedData.getPincode());
            existingCustomer.setStreet(updatedData.getStreet());
            existingCustomer.setAccType(updatedData.getAccType());

        customerrepo.save(existingCustomer);

        return "Customer updated successfully";
    }

}
