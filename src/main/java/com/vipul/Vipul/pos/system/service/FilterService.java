
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.ExpenseDTO;
import com.vipul.Vipul.pos.system.dto.FilterDTO;
import com.vipul.Vipul.pos.system.dto.IncomeDTO;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Locale;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class FilterService {

    private final IncomeService incomeService;
    private final ExpenseService expenseService;

    public FilterDTO filterTransactions(
            LocalDate startDate,
            LocalDate endDate,
            String type,
            Long categoryId) {

        // 1. Validate date range.
        if (startDate != null && endDate != null
                && startDate.isAfter(endDate)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Start date cannot be after end date"
            );
        }

        // 2. Normalize transaction type.
        String filterType = type == null
                ? "ALL"
                : type.trim().toUpperCase(Locale.ROOT);

        if (!filterType.equals("ALL")
                && !filterType.equals("INCOME")
                && !filterType.equals("EXPENSE")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Type must be ALL, INCOME or EXPENSE"
            );
        }

        // 3. Filter income records.
        List<IncomeDTO> incomes = List.of();

        if (filterType.equals("ALL") || filterType.equals("INCOME")) {

            incomes = incomeService.getAllIncomes()
                    .stream()
                    .filter(income -> isWithinDateRange(
                            income.getIncomeDate(),
                            startDate,
                            endDate
                    ))
                    .filter(income -> categoryId == null
                            || Objects.equals(
                            income.getCategoryId(),
                            categoryId
                    ))
                    .toList();
        }

        // 4. Filter expense records.
        List<ExpenseDTO> expenses = List.of();

        if (filterType.equals("ALL") || filterType.equals("EXPENSE")) {

            expenses = expenseService.getAllExpenses()
                    .stream()
                    .filter(expense -> isWithinDateRange(
                            expense.getExpenseDate(),
                            startDate,
                            endDate
                    ))
                    .filter(expense -> categoryId == null
                            || Objects.equals(
                            expense.getCategoryId(),
                            categoryId
                    ))
                    .toList();
        }

        // 5. Calculate filtered income total.
        BigDecimal totalIncome = incomes.stream()
                .map(IncomeDTO::getAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // 6. Calculate filtered expense total.
        BigDecimal totalExpense = expenses.stream()
                .map(ExpenseDTO::getAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // 7. Calculate balance.
        BigDecimal totalBalance =
                totalIncome.subtract(totalExpense);

        // 8. Return filtered result.
        return FilterDTO.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .totalBalance(totalBalance)
                .incomes(incomes)
                .expenses(expenses)
                .build();
    }

    private boolean isWithinDateRange(
            LocalDate transactionDate,
            LocalDate startDate,
            LocalDate endDate) {

        if (transactionDate == null) {
            return false;
        }

        boolean afterStart = startDate == null
                || !transactionDate.isBefore(startDate);

        boolean beforeEnd = endDate == null
                || !transactionDate.isAfter(endDate);

        return afterStart && beforeEnd;
    }
}
