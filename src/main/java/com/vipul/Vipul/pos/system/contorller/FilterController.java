
package com.vipul.Vipul.pos.system.contorller;

import com.vipul.Vipul.pos.system.dto.FilterDTO;
import com.vipul.Vipul.pos.system.service.FilterService;

import lombok.RequiredArgsConstructor;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequiredArgsConstructor
@RequestMapping("/filter")
public class FilterController {

    private final FilterService filterService;

    @GetMapping
    public ResponseEntity<FilterDTO> filterTransactions(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate,

            @RequestParam(defaultValue = "ALL")
            String type,

            @RequestParam(required = false)
            Long categoryId

    ) {

        FilterDTO filteredData =
                filterService.filterTransactions(
                        startDate,
                        endDate,
                        type,
                        categoryId
                );

        return ResponseEntity.ok(filteredData);
    }
}
