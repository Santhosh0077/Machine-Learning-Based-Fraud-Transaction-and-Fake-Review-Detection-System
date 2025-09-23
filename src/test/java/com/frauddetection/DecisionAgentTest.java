package com.frauddetection;

import com.frauddetection.service.DecisionAgent;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import static org.junit.jupiter.api.Assertions.*;
import java.nio.file.*;
import java.util.*;

public class DecisionAgentTest {
    
    @Test
    public void testReviewDecision(@TempDir Path tempDir) throws Exception {
        // Create thresholds file
        Path thresholds = tempDir.resolve("decision_thresholds.json");
        Files.writeString(thresholds, "{\"review_high\": 0.8, \"review_medium\": 0.5, \"txn_high\": 0.01, \"txn_medium\": 0.005}");
        
        System.setProperty("decision.thresholds.path", thresholds.toString());
        
        DecisionAgent agent = new DecisionAgent();
        agent.init();
        
        // Test high risk
        Map<String,Object> high = Map.of("is_fake_prob", 0.9);
        var highRes = agent.decideReview(high);
        assertEquals("BLOCK", highRes.get("action"));
        
        // Test medium risk
        Map<String,Object> med = Map.of("is_fake_prob", 0.6);
        var medRes = agent.decideReview(med);
        assertEquals("FLAG", medRes.get("action"));
        
        // Test low risk
        Map<String,Object> low = Map.of("is_fake_prob", 0.3);
        var lowRes = agent.decideReview(low);
        assertEquals("ALLOW", lowRes.get("action"));
    }
}