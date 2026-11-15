import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { Enrollment } from './enrollment.entity';
import { Student } from '../students/student.entity';
import { Course } from '../courses/course.entity';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment) private readonly enrollments: Repository<Enrollment>,
    @InjectRepository(Student) private readonly students: Repository<Student>,
    @InjectRepository(Course) private readonly courses: Repository<Course>,
  ) {}

  async create(dto: CreateEnrollmentDto): Promise<Enrollment> {
    const student = await this.students.findOneBy({ id: dto.studentId });
    if (!student) throw new NotFoundException(`Student ${dto.studentId} was not found`);
    const course = await this.courses.findOneBy({ id: dto.courseId });
    if (!course) throw new NotFoundException(`Course ${dto.courseId} was not found`);
    return this.enrollments.save(this.enrollments.create({ ...dto, student, course }));
  }

  findAll(): Promise<Enrollment[]> {
    return this.enrollments.find({ relations: { student: true, course: true }, order: { id: 'ASC' } });
  }
}
