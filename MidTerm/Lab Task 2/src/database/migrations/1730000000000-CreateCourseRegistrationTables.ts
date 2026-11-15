import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCourseRegistrationTables1730000000000 implements MigrationInterface {
  name = 'CreateCourseRegistrationTables1730000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE "students" (
      "id" SERIAL NOT NULL,
      "firstName" character varying(100) NOT NULL,
      "lastName" character varying(100) NOT NULL,
      "email" character varying(180) NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
      CONSTRAINT "UQ_students_email" UNIQUE ("email"),
      CONSTRAINT "PK_students_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "courses" (
      "id" SERIAL NOT NULL,
      "code" character varying(20) NOT NULL,
      "title" character varying(160) NOT NULL,
      "credits" integer NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
      CONSTRAINT "UQ_courses_code" UNIQUE ("code"),
      CONSTRAINT "PK_courses_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query(`CREATE TABLE "enrollments" (
      "id" SERIAL NOT NULL,
      "studentId" integer NOT NULL,
      "courseId" integer NOT NULL,
      "semester" character varying(40) NOT NULL,
      "enrolledAt" TIMESTAMP NOT NULL DEFAULT now(),
      CONSTRAINT "UQ_enrollments_student_course_semester" UNIQUE ("studentId", "courseId", "semester"),
      CONSTRAINT "PK_enrollments_id" PRIMARY KEY ("id")
    )`);
    await queryRunner.query('ALTER TABLE "enrollments" ADD CONSTRAINT "FK_enrollments_student" FOREIGN KEY ("studentId") REFERENCES "students"("id") ON DELETE CASCADE ON UPDATE NO ACTION');
    await queryRunner.query('ALTER TABLE "enrollments" ADD CONSTRAINT "FK_enrollments_course" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "enrollments" DROP CONSTRAINT "FK_enrollments_course"');
    await queryRunner.query('ALTER TABLE "enrollments" DROP CONSTRAINT "FK_enrollments_student"');
    await queryRunner.query('DROP TABLE "enrollments"');
    await queryRunner.query('DROP TABLE "courses"');
    await queryRunner.query('DROP TABLE "students"');
  }
}
