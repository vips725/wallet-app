
package com.vipul.Vipul.pos.system.repository;

import com.vipul.Vipul.pos.system.entity.ExpenseEntity;
import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<ExpenseEntity, Long> {

    List<ExpenseEntity> findByProfile_IdOrderByExpenseDateDesc(Long profileId);

    Optional<ExpenseEntity> findByIdAndProfile_Id(Long id, Long profileId);
}
