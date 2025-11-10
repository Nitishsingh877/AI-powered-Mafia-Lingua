package com.mafialingua.controller;

import com.mafialingua.service.TranslationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/translate")
@CrossOrigin(origins = "http://localhost:5173")
public class TranslationController {

    @Autowired
    private TranslationService translationService;

    @PostMapping
    public ResponseEntity<Map<String, String>> translate(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String fromLanguage = request.get("fromLanguage");
        String toLanguage = request.get("toLanguage");
        
        String translation = translationService.translateText(text, fromLanguage, toLanguage);
        
        return ResponseEntity.ok(Map.of(
            "originalText", text,
            "translatedText", translation,
            "fromLanguage", fromLanguage,
            "toLanguage", toLanguage
        ));
    }

    @PostMapping("/detect")
    public ResponseEntity<Map<String, String>> detectLanguage(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        String detectedLanguage = translationService.detectLanguage(text);
        
        return ResponseEntity.ok(Map.of(
            "text", text,
            "detectedLanguage", detectedLanguage
        ));
    }
}