package com.vipul.Vipul.pos.system.contorller;


import com.vipul.Vipul.pos.system.dto.CategoryDTO;
import com.vipul.Vipul.pos.system.service.CategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/categories")

public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping
        public ResponseEntity<CategoryDTO>saveCategory(@Valid @RequestBody CategoryDTO categoryDTO){
            CategoryDTO savedCategory = categoryService.saveCategory(categoryDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCategory);
        }
    @GetMapping
    public List<CategoryDTO> list() { return categoryService.getCategories(); }

    @PutMapping("/{id}")
    public CategoryDTO update(@PathVariable Long id, @Valid @RequestBody CategoryDTO dto) {
        return categoryService.updateCategory(id, dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { categoryService.deleteCategory(id); }
}
