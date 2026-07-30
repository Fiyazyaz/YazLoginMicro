package com.yaz.fe.helper;

import com.yaz.fe.config.ServicesProperties;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

/**
 * Generic helper for calling any backend microservice registered in
 * application.yml under "services:". Callers just pass the logical service
 * name (e.g. "yaz-be") plus a path - the host/port lookup and JSON handling
 * are centralized here.
 */
@Component
public class RestHelper {

    private final RestTemplate restTemplate;
    private final ServicesProperties servicesProperties;

    public RestHelper(RestTemplate restTemplate, ServicesProperties servicesProperties) {
        this.restTemplate = restTemplate;
        this.servicesProperties = servicesProperties;
    }

    public <TRequest, TResponse> ResponseEntity<TResponse> post(
            String serviceName, String path, TRequest body, Class<TResponse> responseType) {
        String url = servicesProperties.get(serviceName).baseUrl() + path;
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<TRequest> entity = new HttpEntity<>(body, headers);
        return restTemplate.exchange(url, HttpMethod.POST, entity, responseType);
    }

    public <TResponse> ResponseEntity<TResponse> get(
            String serviceName, String path, Class<TResponse> responseType) {
        String url = servicesProperties.get(serviceName).baseUrl() + path;
        return restTemplate.getForEntity(url, responseType);
    }
}
