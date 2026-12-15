package com.vipul.Vipul.pos.system.service;


import com.vipul.Vipul.pos.system.dto.CategoryDTO;
import com.vipul.Vipul.pos.system.entity.CategoryEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.CategoryRepository;
import com.vipul.Vipul.pos.system.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final ProfileService profileService;
    private final CategoryService categoryService;
    private final CategoryRepository categoryRepository;
    
    public CategoryDTO saveCategory(CategoryDTO categoryDTO){
        ProfileEntity profile = profileService.getCurrentProfile();
        //if alraedy exist krta hai toh
        if(categoryRepository.existsByNameAndProfile(String.valueOf(categoryDTO.getName()),profile.getId())){
            throw new ResponseStatusException(HttpStatus.CONFLICT,"Category with this name already exist");
        }
        CategoryEntity newCategory = toEntity(categoryDTO,profile);
        newCategory = categoryRepository.save(newCategory);
        return toDTO(newCategory);
    }
    //helper functions
    private CategoryEntity toEntity(CategoryDTO categoryDTO, ProfileEntity profile) {
        return CategoryEntity.builder()
                .name(String.valueOf(Long.valueOf(String.valueOf(categoryDTO.getName()))))
                .icon(categoryDTO.getIcon())
                .profile(profile)
                .type(categoryDTO.getType())
                .build();
    }

    private CategoryDTO toDTO(CategoryEntity entity) {
        return CategoryDTO.builder()
                .id(entity.getId())
                .profileId(String.valueOf(entity.getProfile() != null
                        ? entity.getProfile().getId()
                        : null))
                .name(Long.valueOf(entity.getName()))
                .icon(entity.getIcon())
                .type(entity.getType())
                .build();
    }

}
