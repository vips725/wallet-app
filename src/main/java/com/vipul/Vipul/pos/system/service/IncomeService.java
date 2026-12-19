
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.IncomeDTO;
import com.vipul.Vipul.pos.system.entity.CategoryEntity;
import com.vipul.Vipul.pos.system.entity.IncomeEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.CategoryRepository;
import com.vipul.Vipul.pos.system.repository.IncomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final CategoryRepository categoryRepository;
    private final ProfileService profileService;

    public IncomeDTO saveIncome(IncomeDTO dto) {

        ProfileEntity profile = profileService.getCurrentProfile();

        CategoryEntity category = getIncomeCategory(dto.getCategoryId(), profile);

        IncomeEntity income = IncomeEntity.builder()
                .name(dto.getName())
                .amount(dto.getAmount())
                .icon(dto.getIcon())
                .incomeDate(dto.getIncomeDate())
                .category(category)
                .profile(profile)
                .build();

        return toDTO(incomeRepository.save(income));
    }

    public List<IncomeDTO> getAllIncomes() {

        ProfileEntity profile = profileService.getCurrentProfile();

        return incomeRepository
                .findByProfile_IdOrderByIncomeDateDesc(profile.getId())
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public IncomeDTO getIncomeById(Long id) {

        ProfileEntity profile = profileService.getCurrentProfile();

        IncomeEntity income = incomeRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Income not found"
                ));

        return toDTO(income);
    }

    public IncomeDTO updateIncome(Long id, IncomeDTO dto) {

        ProfileEntity profile = profileService.getCurrentProfile();

        IncomeEntity income = incomeRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Income not found"
                ));

        CategoryEntity category = getIncomeCategory(dto.getCategoryId(), profile);

        income.setName(dto.getName());
        income.setAmount(dto.getAmount());
        income.setIcon(dto.getIcon());
        income.setIncomeDate(dto.getIncomeDate());
        income.setCategory(category);

        return toDTO(incomeRepository.save(income));
    }

    public void deleteIncome(Long id) {

        ProfileEntity profile = profileService.getCurrentProfile();

        IncomeEntity income = incomeRepository
                .findByIdAndProfile_Id(id, profile.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Income not found"
                ));

        incomeRepository.delete(income);
    }

    private CategoryEntity getIncomeCategory(Long categoryId, ProfileEntity profile) {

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

        if (!"income".equalsIgnoreCase(category.getType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected category is not an income category"
            );
        }

        return category;
    }

    private IncomeDTO toDTO(IncomeEntity entity) {

        return IncomeDTO.builder()
                .id(entity.getId())
                .name(entity.getName())
                .amount(entity.getAmount())
                .icon(entity.getIcon())
                .incomeDate(entity.getIncomeDate())
                .categoryId(entity.getCategory().getId())
                .categoryName(entity.getCategory().getName())
                .profileId(String.valueOf(entity.getProfile().getId()))
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}

