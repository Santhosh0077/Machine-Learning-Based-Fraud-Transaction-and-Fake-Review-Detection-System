package com.frauddetection.api;

import com.frauddetection.service.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class FraudDetectionController {
    
    private final ReviewClassifierService reviewService;
    private final TransactionAnomalyService txnService;
    private final DecisionAgent decisionAgent;
    
    public FraudDetectionController(ReviewClassifierService reviewService,
                                  TransactionAnomalyService txnService,
                                  DecisionAgent decisionAgent) {
        this.reviewService = reviewService;
        this.txnService = txnService;
        this.decisionAgent = decisionAgent;
    }
    
    @PostMapping("/analyzeReview")
    public ResponseEntity<Map<String,Object>> analyzeReview(@RequestBody Map<String,String> req) {
        String review = req.get("review");
        if (review == null || review.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "review field required"));
        }
        
        var result = reviewService.classify(review);
        var decision = decisionAgent.decideReview(result);
        
        Map<String,Object> resp = new LinkedHashMap<>();
        resp.put("is_fake_prob", result.get("is_fake_prob"));
        resp.put("model_id", result.get("model_id"));
        resp.put("evidence", decision.get("evidence"));
        resp.put("model_metrics_path", result.get("model_metrics_path"));
        
        return ResponseEntity.ok(resp);
    }
    
    @PostMapping("/analyzeTransaction")
    public ResponseEntity<Map<String,Object>> analyzeTransaction(@RequestBody Map<String,Object> req) {
        try {
            var result = txnService.analyze(req);
            var decision = decisionAgent.decideTransaction(result);
            
            Map<String,Object> resp = new LinkedHashMap<>();
            resp.put("anomaly_score", result.get("anomaly_score"));
            resp.put("model_id", result.get("model_id"));
            resp.put("evidence", decision.get("evidence"));
            resp.put("model_metrics_path", result.get("model_metrics_path"));
            
            return ResponseEntity.ok(resp);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/health")
    public ResponseEntity<Map<String,String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP"));
    }
}