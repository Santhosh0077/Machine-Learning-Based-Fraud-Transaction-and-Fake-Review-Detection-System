package com.frauddetection;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import static org.junit.jupiter.api.Assertions.*;
import java.nio.file.*;

public class DataValidatorTest {
    
    @Test
    public void testDataValidation(@TempDir Path tempDir) throws Exception {
        // Create sample data
        Path reviews = tempDir.resolve("reviews.csv");
        Files.writeString(reviews, "review,label\n\"Great product!\",real\n\"Terrible quality\",fake\n");
        
        Path txns = tempDir.resolve("transactions.csv");
        Files.writeString(txns, "amount,hour,day_of_week,card_age_days,merchant_risk,is_fraud\n100.0,14,3,365,0.5,0\n");
        
        System.setProperty("data.dir", tempDir.toString());
        
        // Run validator
        com.frauddetection.data.DataValidator.main(new String[0]);
        
        // Verify output
        Path card = tempDir.resolve("dataset_card.json");
        assertTrue(Files.exists(card));
        
        String content = Files.readString(card);
        assertTrue(content.contains("\"reviews_rows\": 2"));
        assertTrue(content.contains("\"transactions_rows\": 1"));
    }
}