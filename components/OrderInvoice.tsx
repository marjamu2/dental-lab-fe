
import React from 'react';
import { WorkOrder, Client, Product } from '../types';

interface OrderInvoiceProps {
  order: WorkOrder;
  client: Client | undefined;
  products: Product[];
}

export const OrderInvoice: React.FC<OrderInvoiceProps> = ({ order, client, products }) => {
  const calculateTotal = () => {
    return order.items.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(price);
  };

  return (
    <div id={`invoice-${order.id}`} className="bg-white p-8 max-w-4xl mx-auto border shadow-sm print:border-0 print:shadow-none print:p-0">
      {/* Header */}
      <div className="flex justify-between items-start border-b pb-8 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-primary-600 mb-2">Dental Lab</h1>
          <p className="text-gray-600">Tecnología Dental de Precisión</p>
          <p className="text-sm text-gray-500 mt-4">Calle Falsa 123, Ciudad Dental</p>
          <p className="text-sm text-gray-500">Tel: (011) 4567-8901</p>
          <p className="text-sm text-gray-500">Email: contacto@dentallab.com</p>
        </div>
        <div className="text-right">
          <h2 className="text-2xl font-bold text-gray-800 uppercase">Factura de Trabajo</h2>
          <p className="text-gray-500 mt-1">Nº de Orden: <span className="font-mono text-gray-800">{order.id}</span></p>
          <p className="text-gray-500">Fecha: {new Date().toLocaleDateString()}</p>
          <p className="text-gray-500">Vencimiento: {new Date(order.dueDate).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-2 gap-12 mb-10">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Cliente / Doctor</h3>
          <p className="text-lg font-bold text-gray-800">{client?.name || 'N/A'}</p>
          <p className="text-gray-600">{client?.clinic || 'N/A'}</p>
          <p className="text-gray-600">{client?.phone}</p>
          <p className="text-gray-600">{client?.email}</p>
        </div>
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Información del Paciente</h3>
          <p className="text-lg font-bold text-gray-800">{order.patientName}</p>
          <div className="mt-4 p-3 bg-gray-50 rounded border border-gray-100 italic text-sm text-gray-700">
             <span className="font-bold not-italic text-gray-500 mr-2">Notas:</span>
             {order.notes || 'Sin observaciones adicionales.'}
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-10 text-left border-collapse">
        <thead>
          <tr className="border-b-2 border-gray-100">
            <th className="py-4 font-bold text-gray-700">Descripción del Producto</th>
            <th className="py-4 font-bold text-gray-700 text-center">Material</th>
            <th className="py-4 font-bold text-gray-700 text-center">Cantidad</th>
            <th className="py-4 font-bold text-gray-700 text-right">Precio Unitario</th>
            <th className="py-4 font-bold text-gray-700 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {order.items.map((item, index) => {
            const product = products.find(p => p.id === item.productId);
            return (
              <tr key={index}>
                <td className="py-4 text-gray-800 font-medium">{product?.name || 'Producto Desconocido'}</td>
                <td className="py-4 text-gray-600 text-center">{product?.material || '-'}</td>
                <td className="py-4 text-gray-600 text-center">{item.quantity}</td>
                <td className="py-4 text-gray-600 text-right">{formatPrice(product?.price || 0)}</td>
                <td className="py-4 text-gray-800 font-bold text-right">{formatPrice((product?.price || 0) * item.quantity)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Summary Section */}
      <div className="flex justify-end">
        <div className="w-64 border-t-2 border-gray-100 pt-4">
          <div className="flex justify-between mb-2">
            <span className="text-gray-500">Subtotal</span>
            <span className="text-gray-800 font-medium">{formatPrice(calculateTotal())}</span>
          </div>
          <div className="flex justify-between mb-4 pb-4 border-b">
            <span className="text-gray-500">IVA (0% - Lab)</span>
            <span className="text-gray-800 font-medium">{formatPrice(0)}</span>
          </div>
          <div className="flex justify-between items-center bg-gray-50 p-3 rounded">
            <span className="text-lg font-bold text-gray-800 uppercase">Total</span>
            <span className="text-2xl font-black text-primary-600">{formatPrice(calculateTotal())}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-gray-100 text-center text-gray-400 text-xs">
        <p className="mb-2">Gracias por confiar en nuestros servicios de laboratorio dental.</p>
        <p>Este documento es un comprobante de trabajo entregado y no tiene validez legal como factura fiscal.</p>
      </div>
    </div>
  );
};
