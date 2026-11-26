package br.edu.escola.musica.service;

import br.edu.escola.musica.dto.LoginRequest;
import br.edu.escola.musica.dto.LoginResponse;
import br.edu.escola.musica.exception.CredenciaisInvalidasException;
import br.edu.escola.musica.model.Usuario;
import br.edu.escola.musica.repository.UsuarioRepository;
import br.edu.escola.musica.security.TokenService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder,
                       TokenService tokenService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
    }

    public LoginResponse login(LoginRequest req) {
        Usuario usuario = usuarioRepository.findByUsername(req.username())
                .orElseThrow(CredenciaisInvalidasException::new);
        if (!passwordEncoder.matches(req.senha(), usuario.getSenha())) {
            throw new CredenciaisInvalidasException();
        }
        return new LoginResponse(tokenService.gerar(usuario), usuario.getPerfil().name());
    }
}
