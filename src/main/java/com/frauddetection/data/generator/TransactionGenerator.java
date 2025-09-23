package com.frauddetection.data.generator;

import com.opencsv.CSVWriter;
import java.io.*;
import java.nio.file.*;
import java.time.*;
import java.util.*;

public class TransactionGenerator {
    public static void main(String[] args) throws Exception {
        int reviews = 50000, txns = 100000;
        double fakeRate = 0.03, fraudRate = 0.02;
        long seed = 42;
        
        for (int i = 0; i < args.length; i++) {
            switch (args[i]) {
                case "--reviews" -> reviews = Integer.parseInt(args[++i]);
                case "--transactions" -> txns = Integer.parseInt(args[++i]);
                case "--fakeRate" -> fakeRate = Double.parseDouble(args[++i]);
                case "--fraudRate" -> fraudRate = Double.parseDouble(args[++i]);
                case "--seed" -> seed = Long.parseLong(args[++i]);
            }
        }
        
        Random rnd = new Random(seed);
        Files.createDirectories(Paths.get("data"));
        generateReviews(reviews, fakeRate, rnd);
        generateTransactions(txns, fraudRate, rnd);
        
        System.out.println("Generated " + reviews + " reviews and " + txns + " transactions");
    }

    private static void generateReviews(int n, double fakeRate, Random rnd) throws IOException {
        try (CSVWriter w = new CSVWriter(Files.newBufferedWriter(Paths.get("data/reviews.csv")))) {
            w.writeNext(new String[]{"review_text","is_fake"});
            
            String[] fakeWords = {"terrible", "fake", "awful", "worst", "hate", "disappointing", "useless", "broken", "cheap", "garbage"};
            String[] realWords = {"amazing", "excellent", "great", "love", "perfect", "wonderful", "fantastic", "awesome", "brilliant", "outstanding"};
            
            for (int i = 1; i <= n; i++) {
                boolean fake = rnd.nextDouble() < fakeRate;
                String text;
                
                if (fake) {
                    text = "This product is " + fakeWords[rnd.nextInt(fakeWords.length)] + 
                           " and " + fakeWords[rnd.nextInt(fakeWords.length)] + 
                           ". Do not buy this " + fakeWords[rnd.nextInt(fakeWords.length)] + 
                           " item. " + fakeWords[rnd.nextInt(fakeWords.length)].substring(0, 1).toUpperCase() + 
                           fakeWords[rnd.nextInt(fakeWords.length)].substring(1) + " quality and waste of money.";
                } else {
                    text = "This is an " + realWords[rnd.nextInt(realWords.length)] + 
                           " product with " + realWords[rnd.nextInt(realWords.length)] + 
                           " quality. I " + realWords[rnd.nextInt(realWords.length)] + 
                           " this purchase. Highly " + realWords[rnd.nextInt(realWords.length)] + 
                           " to everyone looking for " + realWords[rnd.nextInt(realWords.length)] + " value.";
                }
                
                w.writeNext(new String[]{
                        text, fake ? "1" : "0"
                });
            }
        }
    }

    private static void generateTransactions(int n, double fraudRate, Random rnd) throws IOException {
        try (CSVWriter w = new CSVWriter(Files.newBufferedWriter(Paths.get("data/transactions.csv")))) {
            w.writeNext(new String[]{"amount","hour","day_of_week","card_age_days","merchant_risk","is_fraud"});
            for (int i = 1; i <= n; i++) {
                boolean fraud = rnd.nextDouble() < fraudRate;
                double amt = fraud ? 1000 + rnd.nextDouble() * 4000 : 50 + rnd.nextDouble() * 150;
                int hour = rnd.nextInt(24);
                int dayOfWeek = rnd.nextInt(7);
                int cardAge = fraud ? 1 + rnd.nextInt(30) : 100 + rnd.nextInt(900);
                double merchantRisk = fraud ? 0.7 + rnd.nextDouble() * 0.3 : rnd.nextDouble() * 0.5;
                
                w.writeNext(new String[]{
                        String.format("%.2f", amt),
                        String.valueOf(hour),
                        String.valueOf(dayOfWeek),
                        String.valueOf(cardAge),
                        String.format("%.3f", merchantRisk),
                        fraud ? "1" : "0"
                });
            }
        }
    }
}