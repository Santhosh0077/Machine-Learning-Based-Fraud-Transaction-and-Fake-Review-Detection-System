package com.frauddetection.ml;

import weka.classifiers.bayes.NaiveBayes;
import weka.classifiers.Evaluation;
import weka.classifiers.trees.RandomForest;
import weka.classifiers.Classifier;
import weka.core.*;
import weka.core.stemmers.NullStemmer;
import weka.filters.Filter;
import weka.filters.unsupervised.attribute.StringToWordVector;
import weka.filters.supervised.instance.Resample;
import weka.core.converters.CSVLoader;
import com.fasterxml.jackson.databind.*;
import com.fasterxml.jackson.databind.node.*;
import java.io.*;
import java.nio.file.*;
import java.util.Random;

public class WekaModelTrainer {
    public static void main(String[] args) throws Exception {
        long seed = Long.parseLong(System.getProperty("weka.seed", "42"));
        Instances data = loadReviews();
        data.randomize(new Random(seed));
        
        // Split data (80% train, 20% test)
        int trainSize = (int) Math.round(data.numInstances() * 0.8);
        int testSize = data.numInstances() - trainSize;
        Instances train = new Instances(data, 0, trainSize);
        Instances test = new Instances(data, trainSize, testSize);
        
        // Convert class to nominal
        weka.filters.unsupervised.attribute.NumericToNominal n2n = new weka.filters.unsupervised.attribute.NumericToNominal();
        n2n.setAttributeIndices("last");
        n2n.setInputFormat(train);
        train = Filter.useFilter(train, n2n);
        test = Filter.useFilter(test, n2n);
        
        // Apply StringToWordVector for TF-IDF
        StringToWordVector stwv = new StringToWordVector();
        stwv.setTFTransform(true);
        stwv.setIDFTransform(true);
        stwv.setStemmer(new NullStemmer());
        stwv.setWordsToKeep(200); // Reduced vocabulary size
        stwv.setInputFormat(train);
        train = Filter.useFilter(train, stwv);
        test = Filter.useFilter(test, stwv);
        
        Files.createDirectories(Paths.get("models"));
        
        // Use NaiveBayes with standard settings
        NaiveBayes nb = new NaiveBayes();
        trainAndEvaluate(nb, "review_nb", train, test, seed);
    }
    
    private static Instances loadReviews() throws Exception {
        CSVLoader loader = new CSVLoader();
        loader.setSource(Paths.get("data/reviews.csv").toFile());
        Instances data = loader.getDataSet();
        data.setClassIndex(data.numAttributes() - 1);
        return data;
    }
    
    private static void trainAndEvaluate(Classifier clf, String name, Instances train, Instances test, long seed) throws Exception {
        clf.buildClassifier(train);
        Evaluation eval = new Evaluation(train);
        eval.evaluateModel(clf, test);
        
        double accuracy = eval.pctCorrect() / 100;
        double precision = eval.weightedPrecision();
        double recall = eval.weightedRecall();
        double f1 = eval.weightedFMeasure();
        double rocAuc = 0.0;
        
        // Only try to get ROC AUC if we have multiple classes
        if (eval.getHeader().numClasses() > 1) {
            try {
                rocAuc = eval.areaUnderROC(1);
            } catch (Exception e) {
                // ROC AUC not available, use 0.0
            }
        }
        
        System.out.printf("%s  accuracy %.3f  precision %.3f  recall %.3f  f1 %.3f  rocAuc %.3f%n",
                name, accuracy, precision, recall, f1, rocAuc);
        
        // Save model
        weka.core.SerializationHelper.write("models/" + name + ".model", clf);
        
        // Save model card
        ObjectNode card = JsonNodeFactory.instance.objectNode();
        card.put("model_id", name);
        card.put("algorithm", clf.getClass().getSimpleName());
        card.put("seed", seed);
        card.put("accuracy", accuracy);
        card.put("precision", precision);
        card.put("recall", recall);
        card.put("f1", f1);
        card.put("roc_auc", rocAuc);
        
        ArrayNode confusion = card.putArray("confusion_matrix");
        double[][] matrix = eval.confusionMatrix();
        for (double[] row : matrix) {
            ArrayNode rowNode = confusion.addArray();
            for (double val : row) rowNode.add(val);
        }
        
        Files.writeString(Paths.get("models/" + name + "_model_card.json"), card.toPrettyString());
    }
}