package com.frauddetection.ml;

import org.deeplearning4j.nn.conf.MultiLayerConfiguration;
import org.deeplearning4j.nn.conf.NeuralNetConfiguration;
import org.deeplearning4j.nn.conf.layers.AutoEncoder;
import org.deeplearning4j.nn.multilayer.MultiLayerNetwork;
import org.deeplearning4j.nn.weights.WeightInit;
import org.deeplearning4j.optimize.listeners.ScoreIterationListener;
import org.nd4j.linalg.activations.Activation;
import org.nd4j.linalg.api.ndarray.INDArray;
import org.nd4j.linalg.dataset.DataSet;

import org.nd4j.linalg.dataset.api.preprocessor.NormalizerStandardize;
import org.nd4j.linalg.learning.config.Adam;
import org.nd4j.linalg.lossfunctions.LossFunctions;
import com.opencsv.CSVReader;
import com.opencsv.CSVReaderBuilder;
import com.fasterxml.jackson.databind.*;
import com.fasterxml.jackson.databind.node.*;
import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.io.File;

public class Dl4jModelTrainer {
    public static void main(String[] args) throws Exception {
        long seed = Long.parseLong(System.getProperty("dl4j.seed", "42"));
        int batch = 128;
        int epochs = 20;
        
        List<double[]> rows = loadTransactions();
        double[][] features = rows.toArray(new double[0][]);
        
        INDArray input = org.nd4j.linalg.factory.Nd4j.create(features);
        DataSet ds = new DataSet(input, input);
        
        // Normalize
        NormalizerStandardize norm = new NormalizerStandardize();
        norm.fit(ds);
        norm.transform(ds);
        
        // Build autoencoder
        MultiLayerConfiguration conf = new NeuralNetConfiguration.Builder()
                .seed(seed)
                .weightInit(WeightInit.XAVIER)
                .updater(new Adam(1e-3))
                .list()
                .layer(0, new org.deeplearning4j.nn.conf.layers.DenseLayer.Builder()
                        .nIn(features[0].length)
                        .nOut(16)
                        .activation(Activation.RELU)
                        .build())
                .layer(1, new org.deeplearning4j.nn.conf.layers.DenseLayer.Builder()
                        .nIn(16)
                        .nOut(8)
                        .activation(Activation.RELU)
                        .build())
                .layer(2, new org.deeplearning4j.nn.conf.layers.DenseLayer.Builder()
                        .nIn(8)
                        .nOut(16)
                        .activation(Activation.RELU)
                        .build())
                .layer(3, new org.deeplearning4j.nn.conf.layers.OutputLayer.Builder()
                        .nIn(16)
                        .nOut(features[0].length)
                        .activation(Activation.IDENTITY)
                        .lossFunction(LossFunctions.LossFunction.MSE)
                        .build())
                .setInputType(org.deeplearning4j.nn.conf.inputs.InputType.feedForward(features[0].length))
                .build();
        
        MultiLayerNetwork net = new MultiLayerNetwork(conf);
        net.init();
        net.setListeners(new ScoreIterationListener(10));
        
        // Train using direct dataset
        for (int i = 0; i < epochs; i++) {
            net.fit(ds);
        }
        
        // Training already done above
        
        // Evaluate reconstruction error on training data
        INDArray recon = net.output(ds.getFeatures());
        INDArray diff = ds.getFeatures().sub(recon);
        INDArray sq = diff.mul(diff);
        INDArray mse = sq.mean(1);
        double[] errors = mse.toDoubleVector();
        
        // Compute threshold (95th percentile)
        Arrays.sort(errors);
        double threshold = errors[(int)(errors.length * 0.95)];
        
        Files.createDirectories(Paths.get("models"));
        
        // Save model
        net.save(new File("models/txn_autoencoder.zip"));
        
        // Save model card
        ObjectNode card = JsonNodeFactory.instance.objectNode();
        card.put("model_id", "txn_autoencoder");
        card.put("algorithm", "DL4J Autoencoder");
        card.put("seed", seed);
        card.put("epochs", epochs);
        card.put("batch_size", batch);
        card.put("encoding_dim", 8);
        card.put("threshold_95", threshold);
        card.put("train_samples", features.length);
        card.put("input_dim", features[0].length);
        
        Files.writeString(Paths.get("models/txn_autoencoder_model_card.json"), card.toPrettyString());
        
        System.out.printf("txn_autoencoder  threshold_95 %.4f  train_samples %d  input_dim %d%n",
                threshold, features.length, features[0].length);
    }
    
    private static List<double[]> loadTransactions() throws Exception {
        List<double[]> rows = new ArrayList<>();
        try (CSVReader r = new CSVReaderBuilder(new FileReader("data/transactions.csv")).build()) {
            String[] header = r.readNext();
            Map<String, Integer> idx = new HashMap<>();
            for (int i = 0; i < header.length; i++) idx.put(header[i], i);
            
            String[] line;
            while ((line = r.readNext()) != null) {
                double[] row = new double[6];
                row[0] = Double.parseDouble(line[idx.get("amount")]);
                row[1] = Double.parseDouble(line[idx.get("hour")]);
                row[2] = Double.parseDouble(line[idx.get("day_of_week")]);
                row[3] = Double.parseDouble(line[idx.get("card_age_days")]);
                row[4] = Double.parseDouble(line[idx.get("merchant_risk")]);
                row[5] = Double.parseDouble(line[idx.get("is_fraud")]);
                rows.add(row);
            }
        }
        return rows;
    }
}