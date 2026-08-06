package com.tushar.portfolio.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

  @Value("${FRONTEND_URL:http://localhost:5173}")
  private String frontendUrl;

  @Bean
  public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {
      @Override
      public void addCorsMappings(CorsRegistry registry) {
        String[] origins = frontendUrl.split(",");
        for (int i = 0; i < origins.length; i++) {
          origins[i] = origins[i].trim();
        }

        registry.addMapping("/api/**")
          .allowedOriginPatterns(origins)
<<<<<<< HEAD
          .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
=======
          .allowedMethods("*")
>>>>>>> 856f1625fe432d4e52105f713b3b9d2eb303aa66
          .allowedHeaders("*")
          .allowCredentials(false);
      }
    };
  }
}
