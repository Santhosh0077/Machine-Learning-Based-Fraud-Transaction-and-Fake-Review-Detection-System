package com.frauddetection;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import static org.junit.jupiter.api.Assertions.*;
import java.nio.file.*;

public class DataGeneratorTest {
    
    @Test
    public void testSyntheticDataGeneration(@TempDir Path tempDir) throws Exception {
        System.setProperty("data.dir", tempDir.toString());
        System.setProperty("reviews.count", "100");
        System.setProperty("reviews.fake.rate", "0.3");
        System.setProperty("transactions.count", "200");
        System.setProperty("transactions.fraud.rate", "0.1");
        System.setProperty("seed", "42");
        
        // Run generator
        com.frauddetection.data.TransactionGenerator.main(new String[0]);
        
        // Verify files exist
        assertTrue(Files.exists(tempDir.resolve("reviews.csv")));
        assertTrue(Files.exists(tempDir.resolve("transactions.csv")));
        
        // Verify content
        long reviewLines = Files.lines(tempDir.resolve("reviews.csv")).count();
        long txnLines = Files.lines(tempDir.resolve("transactions.csv")).count();
        
        assertEquals(101, reviewLines); // header + 100 rows
        assertEquals(201, txnLines); // header + 200 rows
    }
}