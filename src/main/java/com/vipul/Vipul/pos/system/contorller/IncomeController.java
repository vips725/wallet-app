
package com.vipul.Vipul.pos.system.contorller;

import jakarta.validation.Valid;
import com.vipul.Vipul.pos.system.dto.IncomeDTO;
import com.vipul.Vipul.pos.system.service.IncomeService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/incomes")
public class IncomeController {

    private final IncomeService incomeService;

    @PostMapping
    public ResponseEntity<IncomeDTO> saveIncome(
            @Valid @RequestBody IncomeDTO incomeDTO) {

        IncomeDTO savedIncome =
                incomeService.saveIncome(incomeDTO);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedIncome);
    }

    @GetMapping
    public ResponseEntity<List<IncomeDTO>> getAllIncomes() {

        return ResponseEntity.ok(
                incomeService.getAllIncomes()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<IncomeDTO> getIncomeById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                incomeService.getIncomeById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<IncomeDTO> updateIncome(
            @PathVariable Long id,
            @Valid @RequestBody IncomeDTO incomeDTO) {

        return ResponseEntity.ok(
                incomeService.updateIncome(id, incomeDTO)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncome(
            @PathVariable Long id) {

        incomeService.deleteIncome(id);

        return ResponseEntity.noContent().build();
    }
}

