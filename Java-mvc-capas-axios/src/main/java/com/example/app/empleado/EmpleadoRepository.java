package com.example.app.empleado;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmpleadoRepository extends JpaRepository<Empleado, Long> {

    // Buscar por nombre o apellido (case insensitive)
    List<Empleado> findByNombreContainingIgnoreCaseOrApellidoContainingIgnoreCase(
            String nombre, String apellido);

    // Buscar por email
    Empleado findByEmail(String email);

    // Buscar por departamento
    List<Empleado> findByDepartamentoId(Long departamentoId);

    // Buscar por cargo
    List<Empleado> findByCargoContainingIgnoreCase(String cargo);

    // Buscar empleados con salario mayor a un valor
    @Query("SELECT e FROM Empleado e WHERE e.salario >= :salarioMin")
    List<Empleado> findBySalarioGreaterThanEqual(@Param("salarioMin") java.math.BigDecimal salarioMin);
}
