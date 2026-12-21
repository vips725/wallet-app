
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.DashboardDTO;
import com.vipul.Vipul.pos.system.dto.ExpenseDTO;
import com.vipul.Vipul.pos.system.dto.IncomeDTO;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final IncomeService incomeService;
    private final ExpenseService expenseService;

    public DashboardDTO getDashboardData() {

        // 1. Get all income records of the logged-in user.
        List<IncomeDTO> incomes =
                incomeService.getAllIncomes();

        // 2. Get all expense records of the logged-in user.
        List<ExpenseDTO> expenses =
                expenseService.getAllExpenses();

        // 3. Calculate total income.
        BigDecimal totalIncome = incomes.stream()
                .map(IncomeDTO::getAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // 4. Calculate total expenses.
        BigDecimal totalExpense = expenses.stream()
                .map(ExpenseDTO::getAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // 5. Calculate available balance.
        BigDecimal totalBalance =
                totalIncome.subtract(totalExpense);

        // 6. Get the five most recent income records.
        List<IncomeDTO> recentIncomes = incomes.stream()
                .limit(5)
                .toList();

        // 7. Get the five most recent expense records.
        List<ExpenseDTO> recentExpenses = expenses.stream()
                .limit(5)
                .toList();

        // 8. Build and return dashboard response.
        return DashboardDTO.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .totalBalance(totalBalance)
                .recentIncomes(recentIncomes)
                .recentExpenses(recentExpenses)
                .build();
    }
}
