package com.vipul.Vipul.pos.system.service;


import com.vipul.Vipul.pos.system.dto.CategoryDTO;
import com.vipul.Vipul.pos.system.entity.CategoryEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CategoryService {
    private final ProfileService profileService;
    private final CategoryService categoryService;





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
