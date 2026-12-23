
package com.vipul.Vipul.pos.system.contorller;

import jakarta.validation.Valid;
import com.vipul.Vipul.pos.system.dto.ExpenseDTO;
import com.vipul.Vipul.pos.system.service.ExpenseService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ResponseEntity<ExpenseDTO> saveExpense(
            @Valid @RequestBody ExpenseDTO expenseDTO) {

        ExpenseDTO savedExpense =
                expenseService.saveExpense(expenseDTO);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedExpense);
    }

    @GetMapping
    public ResponseEntity<List<ExpenseDTO>> getAllExpenses() {

        return ResponseEntity.ok(
                expenseService.getAllExpenses()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExpenseDTO> getExpenseById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                expenseService.getExpenseById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseDTO> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody ExpenseDTO expenseDTO) {

        return ResponseEntity.ok(
                expenseService.updateExpense(id, expenseDTO)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(
            @PathVariable Long id) {

        expenseService.deleteExpense(id);

        return ResponseEntity.noContent().build();
    }
}
