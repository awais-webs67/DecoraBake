import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Order } from '../entities/Order';
import { OrderItem } from '../entities/OrderItem';
import { Customer } from '../entities/Customer';
import { Product } from '../entities/Product';
import { Payment } from '../entities/Payment';
import { generateOrderNumber } from '../utils/orderNumber';

const orderRepository = AppDataSource.getRepository(Order);
const orderItemRepository = AppDataSource.getRepository(OrderItem);
const customerRepository = AppDataSource.getRepository(Customer);
const productRepository = AppDataSource.getRepository(Product);
const paymentRepository = AppDataSource.getRepository(Payment);

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const { status, startDate, endDate, limit, offset } = req.query;

    const queryBuilder = orderRepository.createQueryBuilder('order')
      .leftJoinAndSelect('order.customer', 'customer')
      .leftJoinAndSelect('order.order_items', 'order_items')
      .leftJoinAndSelect('order.payment', 'payment');

    if (status) {
      queryBuilder.andWhere('order.status = :status', { status });
    }

    if (startDate) {
      queryBuilder.andWhere('order.created_at >= :startDate', { startDate });
    }

    if (endDate) {
      queryBuilder.andWhere('order.created_at <= :endDate', { endDate });
    }

    queryBuilder.orderBy('order.created_at', 'DESC');

    if (limit) {
      queryBuilder.take(parseInt(limit as string));
    }

    if (offset) {
      queryBuilder.skip(parseInt(offset as string));
    }

    const [orders, total] = await queryBuilder.getManyAndCount();

    res.json({ orders, total });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await orderRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['customer', 'order_items', 'order_items.product', 'payment']
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { customer, items, shipping, payment_method } = req.body;

    // Find or create customer
    let customerRecord = await customerRepository.findOne({ where: { email: customer.email } });
    
    if (!customerRecord) {
      customerRecord = customerRepository.create(customer);
      await customerRepository.save(customerRecord);
    } else {
      // Update customer info if changed
      await customerRepository.update(customerRecord.id, customer);
    }

    // Calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await productRepository.findOne({ where: { id: item.product_id } });
      if (!product) {
        return res.status(404).json({ error: `Product with ID ${item.product_id} not found` });
      }

      const price = product.sale_price || product.price;
      const total = parseFloat(price.toString()) * item.quantity;
      subtotal += total;

      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        price: price,
        total: total
      });
    }

    const shipping_cost = shipping?.cost || 0;
    const tax = shipping?.tax || 0;
    const total = subtotal + shipping_cost + tax;

    // Create order
    const order = orderRepository.create({
      order_number: generateOrderNumber(),
      customer_id: customerRecord.id,
      status: 'pending',
      subtotal,
      shipping_cost,
      tax,
      total,
      shipping_address: shipping?.address,
      shipping_city: shipping?.city,
      shipping_state: shipping?.state,
      shipping_postcode: shipping?.postcode,
      shipping_country: shipping?.country || 'Australia',
      notes: req.body.notes
    });

    await orderRepository.save(order);

    // Create order items
    for (const itemData of orderItems) {
      const orderItem = orderItemRepository.create({
        ...itemData,
        order_id: order.id
      });
      await orderItemRepository.save(orderItem);
    }

    // Create payment record
    const payment = paymentRepository.create({
      order_id: order.id,
      payment_method: payment_method || 'pending',
      status: 'pending',
      amount: total
    });
    await paymentRepository.save(payment);

    // Fetch complete order
    const completeOrder = await orderRepository.findOne({
      where: { id: order.id },
      relations: ['customer', 'order_items', 'payment']
    });

    res.status(201).json(completeOrder);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await orderRepository.findOne({ where: { id: parseInt(id) } });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    await orderRepository.update(parseInt(id), { status });

    const updatedOrder = await orderRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['customer', 'order_items', 'payment']
    });

    res.json(updatedOrder);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const order = await orderRepository.findOne({ where: { id: parseInt(id) } });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    await orderRepository.delete(parseInt(id));
    res.json({ message: 'Order deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
