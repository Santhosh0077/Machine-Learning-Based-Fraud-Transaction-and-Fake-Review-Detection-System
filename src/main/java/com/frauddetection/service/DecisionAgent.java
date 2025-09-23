package com.frauddetection.service;

import com.fasterxml.jackson.databind.*;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.nio.file.*;
import java.util.*;

@Service
public class DecisionAgent {
    private JsonNode thresholds;
    
    @PostConstruct
    public void init() throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        thresholds = mapper.readTree(Paths.get("decision_thresholds.json").toFile());
    }
    
    public Map<String,Object> decideReview(Map<String,Object> result) {
        double prob = (Double) result.get("is_fake_prob");
        double high = thresholds.get("review_high").asDouble();
        double med = thresholds.get("review_medium").asDouble();
        
        String action = prob >= high ? "BLOCK" : prob >= med ? "FLAG" : "ALLOW";
        String reason = String.format("fake_prob=%.2f threshold_high=%.2f threshold_med=%.2f", prob, high, med);
        
        List<Map<String,String>> evidence = new ArrayList<>();
        evidence.add(Map.of("type", "REVIEW_CLASSIFIER", "value", String.valueOf(prob), "reason", reason));
        
        return Map.of("action", action, "evidence", evidence);
    }
    
    public Map<String,Object> decideTransaction(Map<String,Object> result) {
        double score = (Double) result.get("anomaly_score");
        double high = thresholds.get("txn_high").asDouble();
        double med = thresholds.get("txn_medium").asDouble();
        
        String action = score >= high ? "BLOCK" : score >= med ? "FLAG" : "ALLOW";
        String reason = String.format("anomaly_score=%.2f threshold_high=%.2f threshold_med=%.2f", score, high, med);
        
        List<Map<String,String>> evidence = new ArrayList<>();
        evidence.add(Map.of("type", "TRANSACTION_ANOMALY", "value", String.valueOf(score), "reason", reason));
        
        return Map.of("action", action, "evidence", evidence);
    }
}