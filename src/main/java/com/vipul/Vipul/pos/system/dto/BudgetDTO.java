package com.vipul.Vipul.pos.system.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetDTO {
    private Long id;
    @NotNull(message = "Category is required")
    private Long categoryId;
    @NotNull(message = "Amount is required") @Positive(message = "Amount must be more than zero")
    private BigDecimal amount;

    // Filled in by the server
    private String categoryName;
    private BigDecimal spent;
    private BigDecimal remaining;
    private int percentUsed;
    private String status; // OK, WARNING (80% or more) or OVER
}
