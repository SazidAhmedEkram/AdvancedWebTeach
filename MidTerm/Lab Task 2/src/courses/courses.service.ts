import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { Course } from './course.entity';

@Injectable()
export class CoursesService {
  constructor(@InjectRepository(Course) private readonly courses: Repository<Course>) {}

  create(dto: CreateCourseDto): Promise<Course> {
    return this.courses.save(this.courses.create(dto));
  }

  findAll(): Promise<Course[]> {
    return this.courses.find({ order: { id: 'ASC' } });
  }
}
