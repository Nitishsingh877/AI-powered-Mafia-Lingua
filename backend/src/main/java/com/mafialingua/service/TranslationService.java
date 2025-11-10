package com.mafialingua.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class TranslationService {

    private final ChatClient chatClient;

    public TranslationService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public String translateText(String text, String fromLanguage, String toLanguage) {
        String prompt = String.format(
            "Translate the following text from %s to %s. Only return the translation, no explanations:\n\n%s",
            fromLanguage, toLanguage, text
        );
        
        return chatClient.prompt()
            .user(prompt)
            .call()
            .content();
    }

    public String detectLanguage(String text) {
        String prompt = String.format(
            "Detect the language of this text and respond with only the language name (e.g., English, Spanish, French, German, etc.):\n\n%s",
            text
        );
        
        String result = chatClient.prompt()
            .user(prompt)
            .call()
            .content();
            
        return result.trim();
    }
}