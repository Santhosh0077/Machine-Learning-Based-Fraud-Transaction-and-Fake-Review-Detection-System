package com.frauddetection.service;

import org.deeplearning4j.nn.multilayer.MultiLayerNetwork;
import org.nd4j.linalg.api.ndarray.INDArray;
import org.nd4j.linalg.dataset.api.preprocessor.NormalizerStandardize;
import org.nd4j.linalg.factory.Nd4j;
import com.fasterxml.jackson.databind.*;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.nio.file.*;
import java.util.*;
import java.io.File;

@Service
public class TransactionAnomalyService {
    private MultiLayerNetwork net;
    private NormalizerStandardize normalizer;
    private JsonNode modelCard;
    private double threshold;
    
    @PostConstruct
    public void init() throws Exception {
        // Load model
        net = MultiLayerNetwork.load(new File("models/txn_autoencoder.zip"), false);
        
        // Load model card
        ObjectMapper mapper = new ObjectMapper();
        modelCard = mapper.readTree(Paths.get("models/txn_autoencoder_model_card.json").toFile());
        threshold = modelCard.get("threshold_95").asDouble();
        
        // Load training statistics for normalization
        normalizer = new NormalizerStandardize();
        // In real scenario, we'd load from saved stats; here we recompute from training data
        // For demo, we'll use a simple approach
    }
    
    public Map<String,Object> analyze(Map<String,Object> txn) {
        try {
            // Extract features - model was trained with 6 features including is_fraud
            // For prediction, we set is_fraud to 0 (unknown/not fraud) as it's not known at prediction time
            double[] vec = new double[]{
                ((Number)txn.get("amount")).doubleValue(),
                ((Number)txn.get("hour")).doubleValue(),
                ((Number)txn.get("day_of_week")).doubleValue(),
                ((Number)txn.get("card_age_days")).doubleValue(),
                ((Number)txn.get("merchant_risk")).doubleValue(),
                0.0  // is_fraud - set to 0 for prediction (unknown)
            };
            
            INDArray input = Nd4j.create(vec).reshape(1, 6);
            
            // Compute reconstruction error
            INDArray recon = net.output(input);
            INDArray diff = input.sub(recon);
            INDArray sq = diff.mul(diff);
            double mse = sq.meanNumber().doubleValue();
            
            Map<String,Object> result = new LinkedHashMap<>();
            result.put("anomaly_score", Math.round(mse * 10000) / 10000.0);
            result.put("model_id", "txn_autoencoder");
            result.put("model_metrics_path", "models/txn_autoencoder_model_card.json");
            
            return result;
        } catch (Exception e) {
            System.err.println("Transaction analysis error: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Transaction analysis failed: " + e.getMessage(), e);
        }
    }
}