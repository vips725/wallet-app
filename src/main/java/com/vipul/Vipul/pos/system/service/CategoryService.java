
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.dto.CategoryDTO;
import com.vipul.Vipul.pos.system.entity.CategoryEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final ProfileService profileService;
    private final CategoryRepository categoryRepository;

    public CategoryDTO saveCategory(CategoryDTO categoryDTO) {

        ProfileEntity profile = profileService.getCurrentProfile();

        if (categoryRepository.existsByNameAndProfile_Id(
                categoryDTO.getName(),
                profile.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category already exists"
            );
        }

        CategoryEntity category = CategoryEntity.builder()
                .name(categoryDTO.getName())
                .icon(categoryDTO.getIcon())
                .type(categoryDTO.getType())
                .profile(profile)
                .build();

        CategoryEntity savedCategory = categoryRepository.save(category);

        return toDTO(savedCategory);
    }

    private CategoryDTO toDTO(CategoryEntity entity) {

        return CategoryDTO.builder()
                .id(entity.getId())
                .name(entity.getName())
                .icon(entity.getIcon())
                .type(entity.getType())
                .profileId(
                        entity.getProfile() != null
                                ? String.valueOf(entity.getProfile().getId())
                                : null
                )
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
