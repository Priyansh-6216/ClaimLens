package com.claimlens.claims.controller;

import com.claimlens.claims.entity.Claim;
import com.claimlens.claims.repository.ClaimRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/claims")
@RequiredArgsConstructor
public class ClaimController {

    private final ClaimRepository claimRepository;

    @GetMapping
    public List<Claim> getAllClaims() {
        // In real life, use pagination and filtering. 
        // For starter MVP, limit to prevent overwhelming frontend.
        return claimRepository.findAll().stream().limit(50).toList();
    }

    @GetMapping("/{id}")
    public Claim getClaim(@PathVariable Long id) {
        return claimRepository.findById(id).orElseThrow(() -> new RuntimeException("Claim not found"));
    }

    // X-FACTOR FEATURE ENDPOINT: AI Lens Insight
    @GetMapping("/{id}/ai-insight")
    public Map<String, Object> getClaimInsight(@PathVariable Long id) {
        Optional<Claim> claimOpt = claimRepository.findById(id);
        if (claimOpt.isEmpty()) {
            return Map.of("error", "Claim not found");
        }
        
        Claim claim = claimOpt.get();
        String insight;

        // Mock algorithmic reasoning based on claim risk score / status
        if (claim.getRiskScore() != null && claim.getRiskScore().doubleValue() > 50) {
            insight = "AI Insight: High risk detected due to anomalous service code combinations relative to member history. Review CPT modifiers 25 and 59.";
        } else if ("DENIED".equalsIgnoreCase(claim.getStatus())) {
            insight = "AI Insight: This claim was denied. Typically this happens when the provider is out of network or pre-authorization was not filed in time.";
        } else {
            insight = "AI Insight: This claim appears standard and falls within normal billing thresholds for this provider.";
        }

        return Map.of(
            "claimId", id,
            "insight", insight,
            "confidenceScore", 92.4,
            "suggestedAction", "DENIED".equalsIgnoreCase(claim.getStatus()) ? "Appeal" : "Proceed"
        );
    }
}
