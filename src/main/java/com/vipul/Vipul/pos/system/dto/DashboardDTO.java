
package com.vipul.Vipul.pos.system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {

    private BigDecimal totalIncome;

    private BigDecimal totalExpense;

    private BigDecimal totalBalance;

    private List<IncomeDTO> recentIncomes;

    private List<ExpenseDTO> recentExpenses;
}
