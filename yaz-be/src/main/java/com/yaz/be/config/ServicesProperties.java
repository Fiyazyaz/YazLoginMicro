package com.yaz.be.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * Binds the top-level "services" map from application.yml.
 *
 * This is intentionally generic: to register a new microservice in the
 * future, just add a new entry under "services:" in the YAML - no code
 * change is required here.
 *
 * services:
 *   yaz-be:
 *     host: localhost
 *     port: 8081
 *   yaz-notify:
 *     host: localhost
 *     port: 8082
 */
@Component
@ConfigurationProperties(prefix = "")
public class ServicesProperties {

    private Map<String, ServiceEndpoint> services = new HashMap<>();

    public Map<String, ServiceEndpoint> getServices() {
        return services;
    }

    public void setServices(Map<String, ServiceEndpoint> services) {
        this.services = services;
    }

    public ServiceEndpoint get(String serviceName) {
        ServiceEndpoint endpoint = services.get(serviceName);
        if (endpoint == null) {
            throw new IllegalStateException("No service config found for '" + serviceName
                    + "'. Add it under 'services:' in application.yml");
        }
        return endpoint;
    }

    public static class ServiceEndpoint {
        private String host;
        private int port;

        public String getHost() {
            return host;
        }

        public void setHost(String host) {
            this.host = host;
        }

        public int getPort() {
            return port;
        }

        public void setPort(int port) {
            this.port = port;
        }

        public String baseUrl() {
            return "http://" + host + ":" + port;
        }
    }
}
