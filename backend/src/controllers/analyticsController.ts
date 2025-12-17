import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Order } from '../entities/Order';
import { Customer } from '../entities/Customer';
import { Product } from '../entities/Product';
import { OrderItem } from '../entities/OrderItem';
import { exportToCSV } from '../utils/csvExport';
import { generatePDFReport } from '../utils/pdfReport';

const orderRepository = AppDataSource.getRepository(Order);
const customerRepository = AppDataSource.getRepository(Customer);
const productRepository = AppDataSource.getRepository(Product);
const orderItemRepository = AppDataSource.getRepository(OrderItem);

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;

    const orderQuery = orderRepository.createQueryBuilder('order');
    
    if (startDate) {
      orderQuery.andWhere('order.created_at >= :startDate', { startDate });
    }
    if (endDate) {
      orderQuery.andWhere('order.created_at <= :endDate', { endDate });
    }

    const orders = await orderQuery.getMany();
    
    const totalSales = orders.reduce((sum, order) => sum + parseFloat(order.total.toString()), 0);
    const totalOrders = orders.length;

    const ordersByStatus = await orderRepository
      .createQueryBuilder('order')
      .select('order.status, COUNT(*) as count')
      .groupBy('order.status')
      .getRawMany();

    const totalCustomers = await customerRepository.count();

    // Recent orders
    const recentOrders = await orderRepository.find({
      take: 10,
      order: { created_at: 'DESC' },
      relations: ['customer']
    });

    // Top products
    const topProducts = await orderItemRepository
      .createQueryBuilder('item')
      .select('item.product_id, item.product_name, SUM(item.quantity) as total_quantity, SUM(item.total) as total_revenue')
      .groupBy('item.product_id, item.product_name')
      .orderBy('total_revenue', 'DESC')
      .limit(10)
      .getRawMany();

    // Sales by date (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const salesByDate = await orderRepository
      .createQueryBuilder('order')
      .select("DATE(order.created_at) as date, SUM(order.total) as total, COUNT(*) as count")
      .where('order.created_at >= :date', { date: thirtyDaysAgo })
      .groupBy('DATE(order.created_at)')
      .orderBy('date', 'ASC')
      .getRawMany();

    res.json({
      totalSales: totalSales.toFixed(2),
      totalOrders,
      totalCustomers,
      ordersByStatus,
      recentOrders,
      topProducts,
      salesByDate
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const exportOrdersCSV = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, status } = req.query;

    const queryBuilder = orderRepository.createQueryBuilder('order')
      .leftJoinAndSelect('order.customer', 'customer')
      .leftJoinAndSelect('order.payment', 'payment');

    if (startDate) {
      queryBuilder.andWhere('order.created_at >= :startDate', { startDate });
    }
    if (endDate) {
      queryBuilder.andWhere('order.created_at <= :endDate', { endDate });
    }
    if (status) {
      queryBuilder.andWhere('order.status = :status', { status });
    }

    const orders = await queryBuilder.getMany();

    const csvData = orders.map(order => ({
      order_number: order.order_number,
      customer_name: order.customer.name,
      customer_email: order.customer.email,
      status: order.status,
      subtotal: order.subtotal,
      shipping_cost: order.shipping_cost,
      tax: order.tax,
      total: order.total,
      payment_method: order.payment?.payment_method || 'N/A',
      payment_status: order.payment?.status || 'N/A',
      created_at: order.created_at
    }));

    const csv = exportToCSV(csvData, [
      'order_number',
      'customer_name',
      'customer_email',
      'status',
      'subtotal',
      'shipping_cost',
      'tax',
      'total',
      'payment_method',
      'payment_status',
      'created_at'
    ]);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=orders-${new Date().toISOString()}.csv`);
    res.send(csv);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const exportProductsCSV = async (req: Request, res: Response) => {
  try {
    const products = await productRepository.find({ relations: ['category'] });

    const csvData = products.map(product => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      category: product.category?.name || '',
      price: product.price,
      sale_price: product.sale_price || '',
      discount_percentage: product.discount_percentage || '',
      stock_quantity: product.stock_quantity,
      stock_status: product.stock_status,
      is_featured: product.is_featured,
      is_active: product.is_active,
      created_at: product.created_at
    }));

    const csv = exportToCSV(csvData, [
      'id',
      'name',
      'slug',
      'category',
      'price',
      'sale_price',
      'discount_percentage',
      'stock_quantity',
      'stock_status',
      'is_featured',
      'is_active',
      'created_at'
    ]);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=products-${new Date().toISOString()}.csv`);
    res.send(csv);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const exportCustomersCSV = async (req: Request, res: Response) => {
  try {
    const customers = await customerRepository.find();

    const csvData = customers.map(customer => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone || '',
      city: customer.city || '',
      state: customer.state || '',
      postcode: customer.postcode || '',
      country: customer.country || '',
      created_at: customer.created_at
    }));

    const csv = exportToCSV(csvData, [
      'id',
      'name',
      'email',
      'phone',
      'city',
      'state',
      'postcode',
      'country',
      'created_at'
    ]);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=customers-${new Date().toISOString()}.csv`);
    res.send(csv);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const generateSalesReportPDF = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;

    const queryBuilder = orderRepository.createQueryBuilder('order')
      .leftJoinAndSelect('order.customer', 'customer');

    if (startDate) {
      queryBuilder.andWhere('order.created_at >= :startDate', { startDate });
    }
    if (endDate) {
      queryBuilder.andWhere('order.created_at <= :endDate', { endDate });
    }

    const orders = await queryBuilder.getMany();

    const totalSales = orders.reduce((sum, order) => sum + parseFloat(order.total.toString()), 0);
    const totalOrders = orders.length;

    const rows = orders.map(order => [
      order.order_number,
      order.customer.name,
      order.status,
      `$${parseFloat(order.total.toString()).toFixed(2)}`,
      new Date(order.created_at).toLocaleDateString()
    ]);

    const pdfBuffer = await generatePDFReport({
      title: 'Sales Report',
      subtitle: 'DecoraBake',
      dateRange: startDate && endDate 
        ? `${new Date(startDate as string).toLocaleDateString()} - ${new Date(endDate as string).toLocaleDateString()}`
        : 'All Time',
      headers: ['Order Number', 'Customer', 'Status', 'Total', 'Date'],
      rows,
      summary: [
        { label: 'Total Orders', value: totalOrders.toString() },
        { label: 'Total Sales', value: `$${totalSales.toFixed(2)}` },
        { label: 'Average Order Value', value: `$${(totalSales / totalOrders || 0).toFixed(2)}` }
      ]
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=sales-report-${new Date().toISOString()}.pdf`);
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
