import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Customer } from '../entities/Customer';

const customerRepository = AppDataSource.getRepository(Customer);

export const getAllCustomers = async (req: Request, res: Response) => {
  try {
    const { search, limit, offset } = req.query;

    const queryBuilder = customerRepository.createQueryBuilder('customer')
      .leftJoinAndSelect('customer.orders', 'orders');

    if (search) {
      queryBuilder.where(
        '(customer.name ILIKE :search OR customer.email ILIKE :search OR customer.phone ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    queryBuilder.orderBy('customer.created_at', 'DESC');

    if (limit) {
      queryBuilder.take(parseInt(limit as string));
    }

    if (offset) {
      queryBuilder.skip(parseInt(offset as string));
    }

    const [customers, total] = await queryBuilder.getManyAndCount();

    res.json({ customers, total });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const customer = await customerRepository.findOne({
      where: { id: parseInt(id) },
      relations: ['orders']
    });

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(customer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const customerData = req.body;

    // Check if email already exists
    const existing = await customerRepository.findOne({ where: { email: customerData.email } });
    if (existing) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const customer = customerRepository.create(customerData);
    await customerRepository.save(customer);

    res.status(201).json(customer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const customerData = req.body;

    const customer = await customerRepository.findOne({ where: { id: parseInt(id) } });
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Check email uniqueness if email is being updated
    if (customerData.email && customerData.email !== customer.email) {
      const existing = await customerRepository.findOne({ where: { email: customerData.email } });
      if (existing) {
        return res.status(400).json({ error: 'Email already exists' });
      }
    }

    await customerRepository.update(parseInt(id), customerData);

    const updatedCustomer = await customerRepository.findOne({
      where: { id: parseInt(id) }
    });

    res.json(updatedCustomer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const customer = await customerRepository.findOne({ 
      where: { id: parseInt(id) },
      relations: ['orders']
    });

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    if (customer.orders && customer.orders.length > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete customer with orders.' 
      });
    }

    await customerRepository.delete(parseInt(id));
    res.json({ message: 'Customer deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
