package com.vipul.Vipul.pos.system.repository;

import com.vipul.Vipul.pos.system.entity.BudgetEntity;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BudgetRepository extends JpaRepository<BudgetEntity, Long> {
    List<BudgetEntity> findByProfile_Id(Long profileId);
    Optional<BudgetEntity> findByProfile_IdAndCategory_Id(Long profileId, Long categoryId);
    Optional<BudgetEntity> findByIdAndProfile_Id(Long id, Long profileId);
}
