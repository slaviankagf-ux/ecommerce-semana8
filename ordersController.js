// Módulo de Gestión de Pedidos - Tienda e-Commerce

const createOrder = async (req, res) => {
    try {
        const { userId, items, totalAmount } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "El carrito de compras no puede estar vacío." 
            });
        }

        const newOrder = {
            orderId: Date.now(),
            userId,
            items,
            totalAmount,
            status: "PENDIENTE_PAGO",
            createdAt: new Date()
        };

        return res.status(201).json({
            success: true,
            message: "Pedido creado exitosamente.",
            order: newOrder
        });

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: "Error interno al procesar el pedido.", 
            error: error.message 
        });
    }
};

module.exports = { createOrder };
