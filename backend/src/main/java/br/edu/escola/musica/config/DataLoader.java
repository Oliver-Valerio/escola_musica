package br.edu.escola.musica.config;

import br.edu.escola.musica.model.*;
import br.edu.escola.musica.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;

@Component
public class DataLoader implements CommandLineRunner {

    private final UsuarioRepository usuarios;
    private final ProfessorRepository professores;
    private final TurmaRepository turmas;
    private final AlunoRepository alunos;
    private final MatriculaRepository matriculas;
    private final PasswordEncoder encoder;

    public DataLoader(UsuarioRepository usuarios, ProfessorRepository professores, TurmaRepository turmas,
                      AlunoRepository alunos, MatriculaRepository matriculas, PasswordEncoder encoder) {
        this.usuarios = usuarios;
        this.professores = professores;
        this.turmas = turmas;
        this.alunos = alunos;
        this.matriculas = matriculas;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (usuarios.count() > 0) return;

        usuarios.save(new Usuario("admin", encoder.encode("admin123"), Perfil.ADMIN));
        usuarios.save(new Usuario("aluno", encoder.encode("aluno123"), Perfil.COMUM));

        Professor carlos = professor("Carlos Silva", "carlos@escola.com", "Violão e guitarra");
        Professor marina = professor("Marina Souza", "marina@escola.com", "Canto");
        Professor rafael = professor("Rafael Lima", "rafael@escola.com", "Bateria");

        Turma violaoIni = turma("Violão Iniciante", "Violão", NivelTurma.INICIANTE, DayOfWeek.MONDAY, 19, 0, 5, carlos);
        Turma violaoAva = turma("Violão Avançado", "Violão", NivelTurma.AVANCADO, DayOfWeek.WEDNESDAY, 20, 0, 4, carlos);
        Turma bateria = turma("Bateria Iniciante", "Bateria", NivelTurma.INICIANTE, DayOfWeek.TUESDAY, 18, 30, 3, rafael);
        Turma canto = turma("Canto Coral", "Canto", NivelTurma.INTERMEDIARIO, DayOfWeek.THURSDAY, 19, 30, 6, marina);

        Aluno ana = aluno("Ana Paula Ribeiro", "ana@email.com", LocalDate.of(2001, 3, 14));
        Aluno bruno = aluno("Bruno Almeida", "bruno@email.com", LocalDate.of(1998, 7, 2));
        Aluno carla = aluno("Carla Mendes", "carla@email.com", LocalDate.of(2005, 11, 25));
        Aluno diego = aluno("Diego Santos", "diego@email.com", LocalDate.of(1995, 1, 9));
        Aluno eduarda = aluno("Eduarda Costa", "eduarda@email.com", LocalDate.of(2003, 5, 30));
        Aluno felipe = aluno("Felipe Rocha", "felipe@email.com", LocalDate.of(2000, 9, 18));

        LocalDate hoje = LocalDate.now();
        matricula(ana, violaoIni, hoje.minusDays(40), StatusMatricula.ATIVA);
        matricula(bruno, violaoIni, hoje.minusDays(35), StatusMatricula.ATIVA);
        matricula(carla, violaoIni, hoje.minusDays(20), StatusMatricula.CANCELADA);
        matricula(diego, violaoAva, hoje.minusDays(60), StatusMatricula.ATIVA);
        // Bateria fica lotada (3 vagas, 3 ativas): serve para demonstrar o erro 409
        matricula(ana, bateria, hoje.minusDays(15), StatusMatricula.ATIVA);
        matricula(eduarda, bateria, hoje.minusDays(12), StatusMatricula.ATIVA);
        matricula(felipe, bateria, hoje.minusDays(5), StatusMatricula.ATIVA);
        matricula(eduarda, canto, hoje.minusDays(90), StatusMatricula.CONCLUIDA);
        matricula(carla, canto, hoje.minusDays(8), StatusMatricula.ATIVA);
    }

    private Professor professor(String nome, String email, String especialidade) {
        Professor p = new Professor();
        p.setNome(nome);
        p.setEmail(email);
        p.setEspecialidade(especialidade);
        return professores.save(p);
    }

    private Turma turma(String nome, String instrumento, NivelTurma nivel, DayOfWeek dia,
                        int hora, int minuto, int vagas, Professor professor) {
        Turma t = new Turma();
        t.setNome(nome);
        t.setInstrumento(instrumento);
        t.setNivel(nivel);
        t.setDiaSemana(dia);
        t.setHorario(LocalTime.of(hora, minuto));
        t.setVagas(vagas);
        t.setProfessor(professor);
        return turmas.save(t);
    }

    private Aluno aluno(String nome, String email, LocalDate nascimento) {
        Aluno a = new Aluno();
        a.setNome(nome);
        a.setEmail(email);
        a.setDataNascimento(nascimento);
        return alunos.save(a);
    }

    private void matricula(Aluno aluno, Turma turma, LocalDate data, StatusMatricula status) {
        Matricula m = new Matricula();
        m.setAluno(aluno);
        m.setTurma(turma);
        m.setDataMatricula(data);
        m.setStatus(status);
        matriculas.save(m);
    }
}
