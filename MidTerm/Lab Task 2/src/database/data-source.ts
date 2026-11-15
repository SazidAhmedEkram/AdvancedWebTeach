import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Enrollment } from '../enrollments/enrollment.entity';
import { Student } from '../students/student.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'postgres',
  database: process.env.DB_DATABASE ?? 'course_registration',
  entities: [Student, Course, Enrollment],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: false,
});
