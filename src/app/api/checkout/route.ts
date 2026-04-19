import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { brandConfig } from '@/config/brand.config';
import type { Database } from '@/types/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cartItems, customerInfo, totalAmount, shippingCost = 0 } = body;

    if (!cartItems || !customerInfo || !totalAmount) {
      return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 });
    }

    // Cliente Supabase tipado explícitamente en este Route Handler
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

    // Generar número de orden
    const { data: orderNumData, error: rpcError } = await supabase
      .rpc('generate_order_number');

    const orderNumber = orderNumData 
      ? String(orderNumData) 
      : `MAISON-${Date.now()}`;

    // Crear el pedido en Supabase
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        customer_email: customerInfo.email,
        customer_name: customerInfo.name,
        customer_phone: customerInfo.phone || null,
        shipping_address: customerInfo.address || {},
        subtotal: totalAmount.subtotal || totalAmount,
        shipping_cost: shippingCost,
        discount_amount: 0,
        total: totalAmount.final || totalAmount,
        currency: brandConfig.brand.currency,
        payment_status: 'pending' as const,
        status: 'pending' as const,
        payment_method: 'wompi',
      })
      .select()
      .single();

    if (orderErr) {
      console.error('Error al crear orden:', orderErr);
      return NextResponse.json({ 
        error: 'Error al crear el pedido en la base de datos' 
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.order_number,
      message: 'Pedido creado correctamente'
    });

  } catch (error: any) {
    console.error('Error en checkout route:', error);
    return NextResponse.json({ 
      error: 'Error interno del servidor' 
    }, { status: 500 });
  }
}