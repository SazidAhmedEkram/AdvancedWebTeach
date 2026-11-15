import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeesRepository: Repository<Employee>,
  ) {}

  create(employeeData: CreateEmployeeDto) {
    const employee = this.employeesRepository.create(employeeData);
    return this.employeesRepository.save(employee);
  }

  findAll() {
    return this.employeesRepository.find();
  }

  async findOne(id: number) {
    const employee = await this.employeesRepository.findOneBy({ id });
    if (!employee) throw new NotFoundException(`Employee ${id} was not found`);
    return employee;
  }

  async update(id: number, changes: UpdateEmployeeDto) {
    const employee = await this.findOne(id);
    Object.assign(employee, changes);
    return this.employeesRepository.save(employee);
  }

  async remove(id: number) {
    const employee = await this.findOne(id);
    await this.employeesRepository.remove(employee);
    return { message: `Employee ${id} deleted successfully` };
  }
}
