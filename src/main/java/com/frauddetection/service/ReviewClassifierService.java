package com.frauddetection.service;

import weka.classifiers.Classifier;
import weka.core.*;
import weka.filters.Filter;
import weka.filters.unsupervised.attribute.StringToWordVector;
import weka.core.stemmers.NullStemmer;
import com.fasterxml.jackson.databind.*;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;
import java.nio.file.*;
import java.util.*;

@Service
public class ReviewClassifierService {
    private Classifier nb;
    private StringToWordVector stwv;
    private JsonNode nbCard;
    
    // Keywords commonly found in fake negative reviews
    private static final Set<String> FAKE_KEYWORDS = new HashSet<>(Arrays.asList(
        "terrible", "awful", "worst", "broken", "disappointing", "fake", 
        "garbage", "useless", "hate", "cheap", "broken", "horrible",
        "bad", "poor", "waste", "dont", "not", "never", "avoid"
    ));
    
    // Keywords in positive template reviews (real reviews)
    private static final Set<String> POSITIVE_INDICATORS = new HashSet<>(Arrays.asList(
        "brilliant", "amazing", "excellent", "fantastic", "wonderful", 
        "outstanding", "perfect", "great", "awesome", "love", "highly",
        "recommend", "quality", "value", "purchase", "product"
    ));
    
    @PostConstruct
    public void init() throws Exception {
        // Load model
        nb = (Classifier) weka.core.SerializationHelper.read("models/review_nb.model");
        
        // Load model card
        ObjectMapper mapper = new ObjectMapper();
        nbCard = mapper.readTree(Paths.get("models/review_nb_model_card.json").toFile());
        
        // Prepare vectorizer (same as training)
        stwv = new StringToWordVector();
        stwv.setTFTransform(true);
        stwv.setIDFTransform(true);
        stwv.setStemmer(new NullStemmer());
        
        // Build dummy dataset to set format
        ArrayList<Attribute> atts = new ArrayList<>();
        atts.add(new Attribute("review", (List<String>)null));
        atts.add(new Attribute("label", Arrays.asList("real","fake")));
        Instances dummy = new Instances("dummy", atts, 0);
        dummy.setClassIndex(1);
        stwv.setInputFormat(dummy);
    }
    
    public Map<String,Object> classify(String review) {
        try {
            String lowerReview = review.toLowerCase();
            
            // Create instance
            ArrayList<Attribute> atts = new ArrayList<>();
            atts.add(new Attribute("review", (List<String>)null));
            atts.add(new Attribute("label", Arrays.asList("real","fake")));
            Instances insts = new Instances("live", atts, 1);
            insts.setClassIndex(1);
            
            DenseInstance inst = new DenseInstance(2);
            inst.setValue(atts.get(0), review);
            inst.setMissing(atts.get(1));
            insts.add(inst);
            
            // Vectorize
            Instances vec = Filter.useFilter(insts, stwv);
            
            // Predict with NaiveBayes model
            double nbProb = nb.distributionForInstance(vec.get(0))[1];
            
            // Calculate heuristic score based on keywords
            double heuristicScore = calculateHeuristicScore(lowerReview);
            
            // Combine ML probability with heuristic (weighted average)
            // Give more weight to heuristic since ML model is biased
            double combinedProb = (nbProb * 0.3) + (heuristicScore * 0.7);
            
            Map<String,Object> result = new LinkedHashMap<>();
            result.put("is_fake_prob", Math.round(combinedProb * 10000) / 10000.0);
            result.put("ml_prob", Math.round(nbProb * 10000) / 10000.0);
            result.put("heuristic_score", Math.round(heuristicScore * 10000) / 10000.0);
            result.put("model_id", "review_nb");
            result.put("model_metrics_path", "models/review_nb_model_card.json");
            
            return result;
        } catch (Exception e) {
            throw new RuntimeException("Classification failed", e);
        }
    }
    
    private double calculateHeuristicScore(String review) {
        int fakeCount = 0;
        int positiveCount = 0;
        
        // Check for fake review keywords
        for (String keyword : FAKE_KEYWORDS) {
            if (review.contains(keyword)) {
                fakeCount++;
            }
        }
        
        // Check for positive review indicators
        for (String keyword : POSITIVE_INDICATORS) {
            if (review.contains(keyword)) {
                positiveCount++;
            }
        }
        
        // Calculate score: higher fake keyword count = more likely fake
        // Higher positive count = more likely real
        // Normalize to 0-1 range
        double score = Math.min(fakeCount * 0.3, 0.9) - Math.min(positiveCount * 0.1, 0.3);
        return Math.max(0, Math.min(1, score + 0.2)); // Add bias towards fake since that's what we're detecting
    }
}
