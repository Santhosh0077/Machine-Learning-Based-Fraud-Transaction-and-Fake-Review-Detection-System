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
            
            Map<String,Object> result = new LinkedHashMap<>();
            result.put("is_fake_prob", Math.round(nbProb * 10000) / 10000.0);
            result.put("model_id", "review_nb");
            result.put("model_metrics_path", "models/review_nb_model_card.json");
            
            return result;
        } catch (Exception e) {
            throw new RuntimeException("Classification failed", e);
        }
    }
}