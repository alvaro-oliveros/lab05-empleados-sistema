package com.example.app.empleado;

import com.example.app.common.exception.ResourceNotFoundException;
import com.example.app.departamento.Departamento;
import com.example.app.departamento.DepartamentoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class EmpleadoService {

    private final EmpleadoRepository empleadoRepository;
    private final DepartamentoRepository departamentoRepository;

    public List<EmpleadoDTO> obtenerTodos() {
        return empleadoRepository.findAll().stream()
                .sorted((e1, e2) -> e1.getId().compareTo(e2.getId()))
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    public EmpleadoDTO obtenerPorId(Long id) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Empleado no encontrado con id: " + id));
        return convertirADTO(empleado);
    }

    public EmpleadoDTO crear(EmpleadoDTO empleadoDTO) {
        Empleado empleado = convertirAEntidad(empleadoDTO);
        Empleado empleadoGuardado = empleadoRepository.save(empleado);
        return convertirADTO(empleadoGuardado);
    }

    public EmpleadoDTO actualizar(Long id, EmpleadoDTO empleadoDTO) {
        Empleado empleadoExistente = empleadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Empleado no encontrado con id: " + id));

        empleadoExistente.setNombre(empleadoDTO.getNombre());
        empleadoExistente.setApellido(empleadoDTO.getApellido());
        empleadoExistente.setEmail(empleadoDTO.getEmail());
        empleadoExistente.setTelefono(empleadoDTO.getTelefono());
        empleadoExistente.setFechaContratacion(empleadoDTO.getFechaContratacion());
        empleadoExistente.setSalario(empleadoDTO.getSalario());
        empleadoExistente.setCargo(empleadoDTO.getCargo());

        if (empleadoDTO.getDepartamentoId() != null) {
            Departamento departamento = departamentoRepository.findById(empleadoDTO.getDepartamentoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Departamento no encontrado con id: " + empleadoDTO.getDepartamentoId()));
            empleadoExistente.setDepartamento(departamento);
        } else {
            empleadoExistente.setDepartamento(null);
        }

        Empleado empleadoActualizado = empleadoRepository.save(empleadoExistente);
        return convertirADTO(empleadoActualizado);
    }

    public void eliminar(Long id) {
        if (!empleadoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Empleado no encontrado con id: " + id);
        }
        empleadoRepository.deleteById(id);
    }

    public List<EmpleadoDTO> buscarPorNombre(String termino) {
        return empleadoRepository.findByNombreContainingIgnoreCaseOrApellidoContainingIgnoreCase(termino, termino)
                .stream()
                .sorted((e1, e2) -> e1.getId().compareTo(e2.getId()))
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    public List<EmpleadoDTO> buscarPorDepartamento(Long departamentoId) {
        return empleadoRepository.findByDepartamentoId(departamentoId)
                .stream()
                .sorted((e1, e2) -> e1.getId().compareTo(e2.getId()))
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    private EmpleadoDTO convertirADTO(Empleado empleado) {
        EmpleadoDTO dto = new EmpleadoDTO();
        dto.setId(empleado.getId());
        dto.setNombre(empleado.getNombre());
        dto.setApellido(empleado.getApellido());
        dto.setEmail(empleado.getEmail());
        dto.setTelefono(empleado.getTelefono());
        dto.setFechaContratacion(empleado.getFechaContratacion());
        dto.setSalario(empleado.getSalario());
        dto.setCargo(empleado.getCargo());

        if (empleado.getDepartamento() != null) {
            dto.setDepartamentoId(empleado.getDepartamento().getId());
            dto.setDepartamentoNombre(empleado.getDepartamento().getNombre());
        }

        return dto;
    }

    private Empleado convertirAEntidad(EmpleadoDTO dto) {
        Empleado empleado = new Empleado();
        empleado.setNombre(dto.getNombre());
        empleado.setApellido(dto.getApellido());
        empleado.setEmail(dto.getEmail());
        empleado.setTelefono(dto.getTelefono());
        empleado.setFechaContratacion(dto.getFechaContratacion());
        empleado.setSalario(dto.getSalario());
        empleado.setCargo(dto.getCargo());

        if (dto.getDepartamentoId() != null) {
            Departamento departamento = departamentoRepository.findById(dto.getDepartamentoId())
                    .orElseThrow(() -> new ResourceNotFoundException("Departamento no encontrado con id: " + dto.getDepartamentoId()));
            empleado.setDepartamento(departamento);
        }

        return empleado;
    }
}
