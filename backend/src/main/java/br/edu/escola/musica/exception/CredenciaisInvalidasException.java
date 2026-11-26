package br.edu.escola.musica.exception;

public class CredenciaisInvalidasException extends RuntimeException {
    public CredenciaisInvalidasException() { super("Usuário ou senha inválidos"); }
}
