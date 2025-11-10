import { createClient } from "../../../../supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const body = await request.json();

    const { customer_name, email, phone, equipment_id, start_date, end_date, total_price } = body;

    // Validate required fields
    if (!customer_name || !email || !phone || !equipment_id || !start_date || !end_date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Insert rental into database
    const { data, error } = await supabase
      .from('rentals')
      .insert([
        {
          customer_name,
          email,
          phone,
          equipment_id,
          start_date,
          end_date,
          total_price,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to create rental' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
