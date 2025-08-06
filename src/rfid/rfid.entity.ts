import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('rfid')
export class Rfid {
  @PrimaryColumn('char', { length: 36 })
  id: string;

  @Column('varchar', { length: 20, name: 'uuid_card' })
  uuidCard: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
