import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('user')
export class User {
  @PrimaryColumn('char', { length: 36 })
  id: string;

  @Column('varchar', { length: 150 })
  name: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column('char', { length: 36, name: 'rfid_id', unique: true, nullable: true })
  rfidId?: string;
}