
package com.vipul.Vipul.pos.system.service;

import java.util.List;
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

    public List<CategoryDTO> getCategories() {
        Long profileId = profileService.getCurrentProfile().getId();
        return categoryRepository.findByProfile_Id(profileId).stream().map(this::toDTO).toList();
    }

    public CategoryDTO updateCategory(Long id, CategoryDTO dto) {
        CategoryEntity category = findOwn(id);
        Long profileId = profileService.getCurrentProfile().getId();
        if (!category.getName().equalsIgnoreCase(dto.getName())
                && categoryRepository.existsByNameAndProfile_Id(dto.getName(), profileId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Category already exists");
        }
        category.setName(dto.getName());
        category.setIcon(dto.getIcon());
        return toDTO(categoryRepository.save(category));
    }

    public void deleteCategory(Long id) {
        try {
            categoryRepository.delete(findOwn(id));
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Category is used by entries or a budget");
        }
    }

    private CategoryEntity findOwn(Long id) {
        Long profileId = profileService.getCurrentProfile().getId();
        return categoryRepository.findByIdAndProfile_Id(id, profileId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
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
