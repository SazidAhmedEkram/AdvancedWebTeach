import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(@InjectRepository(Student) private readonly students: Repository<Student>) {}

  create(dto: CreateStudentDto): Promise<Student> {
    return this.students.save(this.students.create(dto));
  }

  findAll(): Promise<Student[]> {
    return this.students.find({ order: { id: 'ASC' } });
  }
}
