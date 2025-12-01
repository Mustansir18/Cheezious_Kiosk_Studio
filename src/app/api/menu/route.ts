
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

    const categoriesResult = await sql.query`SELECT * FROM MenuCategories`;
    const itemsResult = await sql.query`SELECT * FROM MenuItems`;
    
    return NextResponse.json({ 
        menuCategories: categoriesResult.recordset,
        menuItems: itemsResult.recordset
    });

  } catch (error) {
    console.error('Database query failed:', error);
    // Be careful not to expose sensitive error details to the client
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to retrieve menu.', error: errorMessage }, { status: 500 });
  }
}

// NOTE: You would also need to implement POST, PUT, DELETE handlers for categories and items.
