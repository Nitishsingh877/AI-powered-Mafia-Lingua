package com.mafialingua.service;

import com.microsoft.cognitiveservices.speech.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.FileOutputStream;
import java.io.IOException;
import java.util.concurrent.ExecutionException;

@Service
public class SpeechService {

    @Value("${azure.speech.key}")
    private String speechKey;

    @Value("${azure.speech.region}")
    private String speechRegion;

    public String textToSpeech(String text, String language) throws ExecutionException, InterruptedException, IOException {
        SpeechConfig speechConfig = SpeechConfig.fromSubscription(speechKey, speechRegion);
        
        // Set voice based on language
        String voiceName = getVoiceForLanguage(language);
        speechConfig.setSpeechSynthesisVoiceName(voiceName);
        
        // Use MP3 format for web compatibility
        speechConfig.setSpeechSynthesisOutputFormat(SpeechSynthesisOutputFormat.Audio16Khz32KBitRateMonoMp3);

        try (SpeechSynthesizer synthesizer = new SpeechSynthesizer(speechConfig)) {
            SpeechSynthesisResult result = synthesizer.SpeakTextAsync(text).get();
            
            if (result.getReason() == ResultReason.SynthesizingAudioCompleted) {
                // Save audio to file
                String fileName = "speech_" + System.currentTimeMillis() + ".mp3";
                try (FileOutputStream fos = new FileOutputStream(fileName)) {
                    fos.write(result.getAudioData());
                }
                return fileName;
            } else {
                throw new RuntimeException("Speech synthesis failed: " + result.getReason());
            }
        }
    }

    private String getVoiceForLanguage(String language) {
        return switch (language.toLowerCase()) {
            case "spanish" -> "es-ES-AlvaroNeural";
            case "french" -> "fr-FR-DeniseNeural";
            case "german" -> "de-DE-ConradNeural";
            case "italian" -> "it-IT-DiegoNeural";
            case "portuguese" -> "pt-BR-AntonioNeural";
            case "russian" -> "ru-RU-DmitryNeural";
            case "chinese" -> "zh-CN-YunxiNeural";
            case "japanese" -> "ja-JP-KeitaNeural";
            case "korean" -> "ko-KR-InJoonNeural";
            case "arabic" -> "ar-SA-HamedNeural";
            case "hindi" -> "hi-IN-MadhurNeural";
            default -> "en-US-JennyNeural"; // Default English
        };
    }
}