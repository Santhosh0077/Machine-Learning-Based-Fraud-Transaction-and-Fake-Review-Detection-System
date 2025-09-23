@echo off
echo Running fraud detection pipeline...

REM Create data directory
mkdir data 2>nul
mkdir models 2>nul

REM Generate data
echo Generating synthetic data...
java -cp "build/classes/java/main;build/resources/main" com.frauddetection.data.generator.TransactionGenerator

REM Train Weka models
echo Training Weka models...
java -cp "build/classes/java/main;build/resources/main" com.frauddetection.ml.WekaModelTrainer

REM Train DL4J model
echo Training DL4J model...
java -cp "build/classes/java/main;build/resources/main" com.frauddetection.ml.Dl4jModelTrainer

echo Pipeline completed!