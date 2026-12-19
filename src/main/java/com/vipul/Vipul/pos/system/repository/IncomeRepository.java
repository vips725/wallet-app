
package com.vipul.Vipul.pos.system.repository;

import com.vipul.Vipul.pos.system.entity.IncomeEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface IncomeRepository extends JpaRepository<IncomeEntity, Long> {

    List<IncomeEntity> findByProfile_IdOrderByIncomeDateDesc(Long profileId);

    Optional<IncomeEntity> findByIdAndProfile_Id(Long id, Long profileId);
}
    