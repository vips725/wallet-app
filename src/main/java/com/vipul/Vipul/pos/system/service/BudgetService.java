package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.*;
import com.vipul.Vipul.pos.system.entity.*;
import com.vipul.Vipul.pos.system.repository.*;
import java.math.*;
import java.time.YearMonth;
import java.util.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class BudgetService {
    private final BudgetRepository budgetRepository;
    private final CategoryRepository categoryRepository;
    private final ExpenseService expenseService;
    private final ProfileService profileService;

    public List<BudgetDTO> list(YearMonth month) {
        Long profileId = profileService.getCurrentProfile().getId();
        List<ExpenseDTO> expenses = expenseService.getAllExpenses();
        return budgetRepository.findByProfile_Id(profileId).stream()
                .map(budget -> toDTO(budget, expenses, month)).toList();
    }

    // Creates the budget, or replaces the limit if the category already has one
    public BudgetDTO save(BudgetDTO dto) {
        ProfileEntity profile = profileService.getCurrentProfile();
        CategoryEntity category = categoryRepository.findByIdAndProfile_Id(dto.getCategoryId(), profile.getId())
                .filter(c -> "expense".equalsIgnoreCase(c.getType()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose one of your expense categories"));
        BudgetEntity budget = budgetRepository.findByProfile_IdAndCategory_Id(profile.getId(), category.getId())
                .orElseGet(BudgetEntity::new);
        budget.setProfile(profile);
        budget.setCategory(category);
        budget.setAmount(dto.getAmount());
        return toDTO(budgetRepository.save(budget), expenseService.getAllExpenses(), BudgetService.currentMonth());
    }

    public void delete(Long id) {
        Long profileId = profileService.getCurrentProfile().getId();
        budgetRepository.delete(budgetRepository.findByIdAndProfile_Id(id, profileId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Budget not found")));
    }

    public static YearMonth currentMonth() {
        return YearMonth.now(java.time.ZoneId.of("Asia/Kolkata"));
    }

    private BudgetDTO toDTO(BudgetEntity budget, List<ExpenseDTO> expenses, YearMonth month) {
        BigDecimal spent = expenses.stream()
                .filter(e -> Objects.equals(e.getCategoryId(), budget.getCategory().getId()))
                .filter(e -> e.getExpenseDate() != null && YearMonth.from(e.getExpenseDate()).equals(month))
                .map(ExpenseDTO::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        int percent = spent.multiply(BigDecimal.valueOf(100))
                .divide(budget.getAmount(), 0, RoundingMode.DOWN).intValue();
        String status = spent.compareTo(budget.getAmount()) > 0 ? "OVER" : percent >= 80 ? "WARNING" : "OK";
        return BudgetDTO.builder()
                .id(budget.getId())
                .categoryId(budget.getCategory().getId())
                .categoryName(budget.getCategory().getName())
                .amount(budget.getAmount())
                .spent(spent)
                .remaining(budget.getAmount().subtract(spent))
                .percentUsed(percent)
                .status(status)
                .build();
    }
}
