package com.mafialingua.controller;

import com.mafialingua.service.SpeechService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.Map;

@RestController
@RequestMapping("/api/speech")
@CrossOrigin(origins = "http://localhost:5173")
public class SpeechController {

    @Autowired
    private SpeechService speechService;

    @PostMapping("/tts")
    public ResponseEntity<Resource> textToSpeech(@RequestBody Map<String, String> request) {
        try {
            String text = request.get("text");
            String language = request.get("language");
            
            String fileName = speechService.textToSpeech(text, language);
            File audioFile = new File(fileName);
            
            if (!audioFile.exists()) {
                return ResponseEntity.notFound().build();
            }
            
            Resource resource = new FileSystemResource(audioFile);
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                    .contentType(MediaType.parseMediaType("audio/mpeg"))
                    .body(resource);
                    
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}