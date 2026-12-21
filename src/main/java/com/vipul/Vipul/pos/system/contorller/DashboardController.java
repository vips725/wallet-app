
package com.vipul.Vipul.pos.system.contorller;

import com.vipul.Vipul.pos.system.dto.DashboardDTO;
import com.vipul.Vipul.pos.system.service.DashboardService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<DashboardDTO> getDashboardData() {

        DashboardDTO dashboardDTO =
                dashboardService.getDashboardData();

        return ResponseEntity.ok(dashboardDTO);
    }
}
