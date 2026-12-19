
package com.vipul.Vipul.pos.system.dto;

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

    private String name;

    private BigDecimal amount;

    private String icon;

    private LocalDate expenseDate;

    private Long categoryId;

    private String categoryName;

    private String profileId;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
