package com.claimlens.claims.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "claims")
public class Claim {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "claim_number", unique = true, nullable = false)
    private String claimNumber;

    @Column(name = "member_id", nullable = false)
    private Long memberId;

    @Column(name = "provider_id", nullable = false)
    private Long providerId;

    @Column(name = "claim_date", nullable = false)
    private LocalDate claimDate;

    @Column(name = "received_date", nullable = false)
    private LocalDate receivedDate;

    @Column(name = "processed_date")
    private LocalDate processedDate;

    @Column(name = "total_billed_amount", nullable = false)
    private BigDecimal totalBilledAmount;

    @Column(name = "total_allowed_amount")
    private BigDecimal totalAllowedAmount;

    @Column(name = "total_paid_amount")
    private BigDecimal totalPaidAmount;

    @Column(nullable = false)
    private String status;

    @Column(name = "denial_reason_id")
    private Long denialReasonId;

    @Column(name = "risk_score")
    private BigDecimal riskScore;

    @Column(name = "source_system")
    private String sourceSystem;

    @Column(name = "created_by")
    private Long createdBy;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}
