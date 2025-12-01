
import { NextResponse } from 'next/server';
import sql from 'mssql';

// IMPORTANT: Replace with your actual database configuration
// It's strongly recommended to use environment variables for this
const dbConfig = {
    user: process.env.DB_USER || 'your_username',
    password: process.env.DB_PASSWORD || 'your_password',
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_DATABASE || 'CheeziousDB',
    options: {
        encrypt: process.env.NODE_ENV === 'production', // Use encryption for production
        trustServerCertificate: true, // Change to false for production with a valid certificate
    },
};

export async function GET() {
  try {
    // Ensure the connection pool is not already created
    if (!sql.globalConnection) {
        await sql.connect(dbConfig);
    }

    const result = await sql.query`SELECT * FROM Orders`; // Assuming you have an 'Orders' table

    // You would also need to fetch order items and structure the data as needed
    // For now, we'll just return the raw orders
    
    return NextResponse.json(result.recordset);

  } catch (error) {
    console.error('Database query failed:', error);
    // Be careful not to expose sensitive error details to the client
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to retrieve orders.', error: errorMessage }, { status: 500 });
  }
}

// NOTE: You would also need to implement POST, PUT, DELETE handlers
// to create, update, and delete orders in your SQL database.
// For example, a POST handler would look something like this:
/*
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // You should validate the body against a schema (e.g., using Zod)

    await sql.connect(dbConfig);
    
    // This is a simplified example. In a real app, you would:
    // 1. Start a transaction
    // 2. Insert into the Orders table
    // 3. Get the new Order ID
    // 4. Loop through items and insert into an OrderItems table with the new Order ID
    // 5. Commit the transaction
    
    const result = await sql.query`
        INSERT INTO Orders (OrderNumber, BranchId, TotalAmount, /*...other fields*\/) 
        VALUES (${body.orderNumber}, ${body.branchId}, ${body.totalAmount}, /*...other values*\/)
    `;

    return NextResponse.json({ message: 'Order created successfully', data: result }, { status: 201 });
  } catch (error) {
    console.error('Failed to create order:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to create order.', error: errorMessage }, { status: 500 });
  }
}
*/
