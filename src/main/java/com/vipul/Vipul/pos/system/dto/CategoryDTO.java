
package com.vipul.Vipul.pos.system.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CategoryDTO {

    private Long id;
    @NotBlank(message = "Name is required")
    private String name;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String profileId;
    @NotNull @Pattern(regexp = "(?i)income|expense", message = "Type must be income or expense")
    private String type;
    private String icon;
}
