package com.frauddetection;

import com.frauddetection.data.generator.TransactionGenerator;
import com.frauddetection.ml.WekaModelTrainer;
import com.frauddetection.ml.Dl4jModelTrainer;

public class PipelineRunner {
    public static void main(String[] args) throws Exception {
        System.out.println("Starting fraud detection pipeline...");
        
        // Generate data
        System.out.println("Generating synthetic data...");
        TransactionGenerator.main(new String[0]);
        
        System.out.println("Training Weka models...");
        WekaModelTrainer.main(new String[0]);
        
        // Train DL4J model
        System.out.println("Training DL4J model...");
        Dl4jModelTrainer.main(new String[0]);
        
        System.out.println("Pipeline completed successfully!");
    }
}