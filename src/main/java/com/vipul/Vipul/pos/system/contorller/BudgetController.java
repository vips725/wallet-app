package com.vipul.Vipul.pos.system.contorller;

import com.vipul.Vipul.pos.system.dto.BudgetDTO;
import com.vipul.Vipul.pos.system.service.BudgetService;
import jakarta.validation.Valid;
import java.time.YearMonth;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/budgets")
public class BudgetController {
    private final BudgetService budgetService;

    // GET /budgets?month=2026-12 (defaults to the current month)
    @GetMapping
    public List<BudgetDTO> list(@RequestParam(required = false) String month) {
        return budgetService.list(month == null ? BudgetService.currentMonth() : YearMonth.parse(month));
    }

    @PostMapping
    public BudgetDTO save(@Valid @RequestBody BudgetDTO dto) {
        return budgetService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        budgetService.delete(id);
    }
}
