
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.ExpenseDTO;
import com.vipul.Vipul.pos.system.entity.CategoryEntity;
import com.vipul.Vipul.pos.system.entity.ExpenseEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.CategoryRepository;
import com.vipul.Vipul.pos.system.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final ProfileService profileService;

    public ExpenseDTO saveExpense(ExpenseDTO dto) {

        ProfileEntity profile = profileService.getCurrentProfile();

        CategoryEntity category = getExpenseCategory(dto.getCategoryId(), profile);

        ExpenseEntity expense = ExpenseEntity.builder()
                .name(dto.getName())
                .amount(dto.getAmount())
                .icon(dto.getIcon())
                .expenseDate(dto.getExpenseDate())
                .category(category)
                .profile(profile)
                .build();

        return toDTO(expenseRepository.save(expense));
    }

    public List<ExpenseDTO> getAllExpenses() {

        ProfileEntity profile = profileService.getCurrentProfile();

        return expenseRepository
                .findByProfile_IdOrderByExpenseDateDesc(profile.getId())
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public ExpenseDTO getExpenseById(Long id) {

        ProfileEntity profile = profileService.getCurrentProfile();

        ExpenseEntity expense = expenseRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found"
                ));

        return toDTO(expense);
    }

    public ExpenseDTO updateExpense(Long id, ExpenseDTO dto) {

        ProfileEntity profile = profileService.getCurrentProfile();

        ExpenseEntity expense = expenseRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found"
                ));

        CategoryEntity category = getExpenseCategory(dto.getCategoryId(), profile);

        expense.setName(dto.getName());
        expense.setAmount(dto.getAmount());
        expense.setIcon(dto.getIcon());
        expense.setExpenseDate(dto.getExpenseDate());
        expense.setCategory(category);

        return toDTO(expenseRepository.save(expense));
    }

    public void deleteExpense(Long id) {

        ProfileEntity profile = profileService.getCurrentProfile();

        ExpenseEntity expense = expenseRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found"
                ));

        expenseRepository.delete(expense);
    }

    private CategoryEntity getExpenseCategory(Long categoryId, ProfileEntity profile) {

        if (categoryId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Category ID is required"
            );
        }

        CategoryEntity category = categoryRepository
                .findByIdAndProfile_Id(categoryId, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"
                ));

        if (!"expense".equalsIgnoreCase(category.getType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected category is not an expense category"
            );
        }

        return category;
    }

    private ExpenseDTO toDTO(ExpenseEntity entity) {

        return ExpenseDTO.builder()
                .id(entity.getId())
                .name(entity.getName())
                .amount(entity.getAmount())
                .icon(entity.getIcon())
                .expenseDate(entity.getExpenseDate())
                .categoryId(entity.getCategory().getId())
                .categoryName(entity.getCategory().getName())
                .profileId(String.valueOf(entity.getProfile().getId()))
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
