package com.claimlens.dashboard.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        // Hardcoded or dynamically aggregated KPIs. Returning static for prototype velocity.
        return Map.of(
            "totalClaims", 124532,
            "approvedClaims", 95340,
            "deniedClaims", 14678,
            "avgTurnaroundDays", 4.8,
            "totalPaidAmount", 9832450.22,
            "avgRiskScore", 28.4
        );
    }
    
    @GetMapping("/monthly-trends")
    public List<Map<String, Object>> getMonthlyTrends() {
        return List.of(
            Map.of("month", "2024-01", "approved", 8000, "denied", 1200),
            Map.of("month", "2024-02", "approved", 8500, "denied", 1100),
            Map.of("month", "2024-03", "approved", 9200, "denied", 1400)
        );
    }
}
