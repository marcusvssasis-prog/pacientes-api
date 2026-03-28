import { Injectable } from '@nestjs/common';
import { Paciente } from './paciente.interface';

@Injectable()
export class PacienteService {

  private pacientes: Paciente[] = [];

  // cadastrar
  cadastrar(paciente: Paciente) {
    this.pacientes.push(paciente);
    return paciente;
  }

  // listar todos
  listar() {
    return this.pacientes;
  }

  // buscar por cpf
  buscarPorCpf(cpf: string) {
    return this.pacientes.find(p => p.cpf === cpf);
  }
}
