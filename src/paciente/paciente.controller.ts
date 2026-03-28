import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PacienteService } from './paciente.service';
import type{ Paciente } from './paciente.interface';

@Controller('paciente')
export class PacienteController {

  constructor(private service: PacienteService) {}

  // POST /paciente
  @Post()
  cadastrar(@Body() paciente: Paciente) {
    return this.service.cadastrar(paciente);
  }

  // GET /paciente
  @Get()
  listar() {
    return this.service.listar();
  }

  // GET /paciente/:cpf
  @Get(':cpf')
  buscar(@Param('cpf') cpf: string) {
    return this.service.buscarPorCpf(cpf);
  }
}