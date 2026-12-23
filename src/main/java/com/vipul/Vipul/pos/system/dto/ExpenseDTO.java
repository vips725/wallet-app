
package com.vipul.Vipul.pos.system.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExpenseDTO {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotNull(message = "Amount is required") @Positive(message = "Amount must be more than zero")
    private BigDecimal amount;

    private String icon;

    @NotNull(message = "Date is required")
    private LocalDate expenseDate;

    @NotNull(message = "Category is required")
    private Long categoryId;

    private String categoryName;

    private String profileId;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
