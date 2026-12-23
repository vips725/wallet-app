package com.vipul.Vipul.pos.system.repository;

import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProfileRepository extends JpaRepository<ProfileEntity ,Long> {

  Optional<ProfileEntity> findByEmail(String email);

  Optional<ProfileEntity> findByActivationToken(String activationToken);


    Optional<ProfileEntity> findByResetToken(String resetToken);
}
