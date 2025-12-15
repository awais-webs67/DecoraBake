import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import PDFDocument from 'pdfkit';
import { Parser } from 'json2csv';

export const createOrder = async (req: Request, res: Response) => {
    try {
        const { items, totalAmount, shippingAddress, paymentMethod, guestEmail } = req.body;
        // items: [{ productId, quantity, price }]
        
        const userId = (req as any).user?.userId;

        const order = await prisma.order.create({
            data: {
                userId: userId || null,
                guestEmail: userId ? null : guestEmail,
                totalAmount: Number(totalAmount),
                paymentMethod,
                shippingAddress: JSON.stringify(shippingAddress),
                status: 'PENDING',
                paymentStatus: 'PAID', // Mocking successful payment
                items: {
                    create: await Promise.all(items.map(async (item: any) => {
                        const product = await prisma.product.findUnique({ where: { id: item.productId } });
                        return {
                            productId: item.productId,
                            productName: product?.name || "Unknown Product",
                            price: Number(item.price),
                            quantity: item.quantity
                        }
                    }))
                }
            }
        });
        res.json(order);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const getOrders = async (req: Request, res: Response) => {
    try {
        const orders = await prisma.order.findMany({
            include: { user: true, items: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
    try {
        const { status, paymentStatus } = req.body;
        const order = await prisma.order.update({
            where: { id: Number(req.params.id) },
            data: { status, paymentStatus }
        });
        res.json(order);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const exportOrders = async (req: Request, res: Response) => {
    const { format } = req.query; // csv or pdf
    const orders = await prisma.order.findMany({
        include: { user: true, items: true }
    });

    if (format === 'csv') {
        const fields = ['id', 'user.email', 'guestEmail', 'totalAmount', 'status', 'createdAt'];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(orders);
        res.header('Content-Type', 'text/csv');
        res.attachment('orders.csv');
        return res.send(csv);
    } else if (format === 'pdf') {
        const doc = new PDFDocument();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=orders.pdf');
        
        doc.pipe(res);
        doc.fontSize(20).text('Order Report', { align: 'center' });
        doc.moveDown();
        
        orders.forEach(order => {
            doc.fontSize(12).text(`Order #${order.id} - ${order.totalAmount} - ${order.status}`);
            doc.fontSize(10).text(`Date: ${order.createdAt}`);
            doc.text(`Customer: ${order.user?.email || order.guestEmail || 'Guest'}`);
            doc.moveDown();
        });
        
        doc.end();
    } else {
        res.status(400).json({ message: "Invalid format" });
    }
};

export const getAnalytics = async (req: Request, res: Response) => {
    try {
        const totalOrders = await prisma.order.count();
        const totalSales = await prisma.order.aggregate({
            _sum: { totalAmount: true }
        });
        const totalProducts = await prisma.product.count();
        const lowStock = await prisma.product.count({
            where: { stock: { lt: 10 } }
        });

        res.json({
            totalOrders,
            totalSales: totalSales._sum.totalAmount || 0,
            totalProducts,
            lowStock
        });
    } catch (error) {
        res.status(500).json({ error });
    }
};
