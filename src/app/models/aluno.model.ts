export interface Disciplina {
  codigo: string;
  nome: string;
  professor: string;
}

export interface Aluno {
  ra: string;
  nome: string;
  disciplinas: Disciplina[];
}

// Payload para PUT — não envia o ra (vai pela URL) nem campos de metadata
export interface AlunoAtualizacao {
  nome: string;
  disciplinas: Disciplina[];
}
