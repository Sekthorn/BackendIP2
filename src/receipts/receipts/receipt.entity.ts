import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Receipt {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  issuedAt: string;

  @Column()
  name: string;

  @Column('float')
  price: number;
}
