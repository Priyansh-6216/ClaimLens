package com.claimlens.claims.repository;

import com.claimlens.claims.entity.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
    
    List<Claim> findByStatus(String status);
    
    // An example native query to get high risk claims quickly
    @Query(value = "SELECT * FROM claims ORDER BY risk_score DESC LIMIT 10", nativeQuery = true)
    List<Claim> findTopRiskyClaims();
    
}
