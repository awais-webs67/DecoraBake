import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { Customer } from './Customer';
import { OrderItem } from './OrderItem';
import { Payment } from './Payment';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  order_number!: string;

  @Column({ type: 'int' })
  customer_id!: number;

  @ManyToOne(() => Customer, customer => customer.orders)
  @JoinColumn({ name: 'customer_id' })
  customer!: Customer;

  @Column({ type: 'varchar', length: 50, default: 'pending' })
  status!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  shipping_cost!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  tax!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total!: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  shipping_address?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  shipping_city?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  shipping_state?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  shipping_postcode?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  shipping_country?: string;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @OneToMany(() => OrderItem, orderItem => orderItem.order, { cascade: true })
  order_items!: OrderItem[];

  @OneToOne(() => Payment, payment => payment.order)
  payment!: Payment;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
