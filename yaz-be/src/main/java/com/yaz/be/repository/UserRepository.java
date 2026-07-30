package com.yaz.be.repository;

import com.yaz.be.model.User;
import org.springframework.data.redis.core.HashOperations;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.Optional;

@Repository
public class UserRepository {

    private static final String KEY_PREFIX = "user:";

    private final HashOperations<String, String, String> hashOps;

    public UserRepository(HashOperations<String, String, String> hashOps) {
        this.hashOps = hashOps;
    }

    private String key(String username) {
        return KEY_PREFIX + username;
    }

    public boolean exists(String username) {
        return hashOps.hasKey(key(username), "username")
                || Boolean.TRUE.equals(hashOps.getOperations().hasKey(key(username)));
    }

    public User save(User user) {
        Map<String, String> fields = user.toMap();
        hashOps.putAll(key(user.getUsername()), fields);
        return user;
    }

    public Optional<User> findByUsername(String username) {
        Map<String, String> fields = hashOps.entries(key(username));
        if (fields == null || fields.isEmpty()) {
            return Optional.empty();
        }
        return Optional.of(User.fromMap(fields));
    }
}
