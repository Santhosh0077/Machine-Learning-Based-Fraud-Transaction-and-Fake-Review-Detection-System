package com.frauddetection;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class ApiIntegrationTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @Test
    public void testHealthEndpoint() throws Exception {
        mockMvc.perform(get("/api/health"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.status").value("UP"));
    }
    
    @Test
    public void testAnalyzeReviewEndpoint() throws Exception {
        String request = "{\"review\": \"This product is amazing! Highly recommend.\"}";
        
        mockMvc.perform(post("/api/analyzeReview")
                       .contentType("application/json")
                       .content(request))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.is_fake_prob").exists())
               .andExpect(jsonPath("$.model_id").exists())
               .andExpect(jsonPath("$.evidence").isArray())
               .andExpect(jsonPath("$.model_metrics_path").exists());
    }
    
    @Test
    public void testAnalyzeTransactionEndpoint() throws Exception {
        String request = "{\"amount\": 150.0, \"hour\": 14, \"day_of_week\": 3, \"card_age_days\": 365, \"merchant_risk\": 0.3}";
        
        mockMvc.perform(post("/api/analyzeTransaction")
                       .contentType("application/json")
                       .content(request))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.anomaly_score").exists())
               .andExpect(jsonPath("$.model_id").exists())
               .andExpect(jsonPath("$.evidence").isArray())
               .andExpect(jsonPath("$.model_metrics_path").exists());
    }
}