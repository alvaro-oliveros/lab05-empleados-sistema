package com.example.app.usuario;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class LoginController {

    private final UsuarioRepository usuarioRepository;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginDTO loginDTO) {
        Optional<Usuario> usuario = usuarioRepository.findByLoginAndClave(
                loginDTO.getLogin(),
                loginDTO.getClave()
        );

        if (usuario.isPresent()) {
            return ResponseEntity.ok(new LoginResponse(
                    true,
                    "Login exitoso",
                    usuario.get().getNombre()
            ));
        } else {
            return ResponseEntity.ok(new LoginResponse(
                    false,
                    "Usuario o contraseña incorrectos",
                    null
            ));
        }
    }
}
