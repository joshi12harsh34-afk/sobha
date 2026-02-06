import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { config } from 'dotenv';
import { query, testConnection, closePool } from '../app/lib/db/connection';

// Load environment variables from .env.local or .env
const envLocalPath = join(process.cwd(), '.env.local');
const envPath = join(process.cwd(), '.env');

if (existsSync(envLocalPath)) {
  config({ path: envLocalPath });
  console.log('📄 Loaded environment variables from .env.local');
} else if (existsSync(envPath)) {
  config({ path: envPath });
  console.log('📄 Loaded environment variables from .env');
} else {
  console.log('⚠️  No .env.local or .env file found. Using system environment variables.');
}

async function runSchema() {
  try {
    // Display connection info (without password)
    console.log('\n📊 Database Connection Info:');
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`   Port: ${process.env.DB_PORT || '5432'}`);
    console.log(`   Database: ${process.env.DB_NAME || 'eldeco7peaks'}`);
    console.log(`   User: ${process.env.DB_USER || 'postgres'}`);
    console.log(`   Password: ${process.env.DB_PASSWORD ? '***' : '(not set)'}`);
    console.log('');
    
    console.log('Testing database connection...');
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.error('\n❌ Database connection failed!');
      console.error('\nTroubleshooting steps:');
      console.error('1. Make sure PostgreSQL is running');
      console.error('2. Check your .env.local file has correct credentials:');
      console.error('   DB_HOST=localhost');
      console.error('   DB_PORT=5432');
      console.error('   DB_NAME=eldeco7peaks');
      console.error('   DB_USER=postgres');
      console.error('   DB_PASSWORD=your_password');
      console.error('3. Verify database exists: psql -U postgres -c "\\l"');
      process.exit(1);
    }
    
    console.log('✅ Database connection successful!');
    console.log('Reading schema files...\n');
    
    // Define all schema files to run in order
    const schemaFiles = [
      'app/lib/db/schema.sql',              // Main schema (leads, enquiries)
      'app/lib/db/tracking_schema.sql',      // Tracking table
      'app/lib/db/schema_update.sql',        // Updates to enquiries table
      'app/lib/db/add_submitted_count.sql',  // Add submitted_count columns
      'app/lib/db/update_tracking_schema.sql', // Update tracking table constraints
    ];
    
    // Combine all schema files
    let allSchemaSQL = '';
    for (const schemaFile of schemaFiles) {
      const schemaPath = join(process.cwd(), schemaFile);
      if (existsSync(schemaPath)) {
        console.log(`📄 Reading ${schemaFile}...`);
        const schemaSQL = readFileSync(schemaPath, 'utf-8');
        allSchemaSQL += `\n-- ============================================\n`;
        allSchemaSQL += `-- File: ${schemaFile}\n`;
        allSchemaSQL += `-- ============================================\n\n`;
        allSchemaSQL += schemaSQL;
        allSchemaSQL += '\n';
      } else {
        console.log(`⚠️  File not found: ${schemaFile}`);
      }
    }
    
    if (!allSchemaSQL.trim()) {
      console.error('❌ No schema files found!');
      process.exit(1);
    }
    
    const schemaSQL = allSchemaSQL;
    
    // Remove single-line comments
    const cleanedSQL = schemaSQL
      .split('\n')
      .filter(line => !line.trim().startsWith('--'))
      .join('\n');
    
    // Split statements more carefully - handle function bodies with $$
    const statements: string[] = [];
    let currentStatement = '';
    let inFunction = false;
    let dollarQuote = '';
    
    const lines = cleanedSQL.split('\n');
    for (const line of lines) {
      currentStatement += line + '\n';
      
      // Check for dollar-quoted strings (used in functions)
      const dollarMatch = line.match(/\$([^$]*)\$/g);
      if (dollarMatch) {
        for (const match of dollarMatch) {
          if (!dollarQuote) {
            dollarQuote = match;
            inFunction = true;
          } else if (match === dollarQuote) {
            dollarQuote = '';
            inFunction = false;
          }
        }
      }
      
      // If we're not in a function and we see a semicolon, it's the end of a statement
      if (!inFunction && line.trim().endsWith(';')) {
        const stmt = currentStatement.trim();
        if (stmt.length > 0) {
          statements.push(stmt);
        }
        currentStatement = '';
      }
    }
    
    // Add any remaining statement
    if (currentStatement.trim().length > 0) {
      statements.push(currentStatement.trim());
    }
    
    console.log(`Executing ${statements.length} SQL statements...\n`);
    
    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      if (statement) {
        try {
          await query(statement);
          const preview = statement.substring(0, 60).replace(/\s+/g, ' ').replace(/\n/g, ' ');
          console.log(`✅ [${i + 1}/${statements.length}] ${preview}...`);
        } catch (error: any) {
          // Ignore "already exists" errors for IF NOT EXISTS statements
          if (error.message?.includes('already exists') || 
              error.message?.includes('duplicate') ||
              (error.message?.includes('relation') && error.message?.includes('already exists')) ||
              error.message?.includes('column') && error.message?.includes('already exists')) {
            const preview = statement.substring(0, 60).replace(/\s+/g, ' ').replace(/\n/g, ' ');
            console.log(`⚠️  [${i + 1}/${statements.length}] ${preview}... (already exists)`);
          } else if (error.message?.includes('does not exist') && statement.toUpperCase().includes('UPDATE')) {
            // Ignore UPDATE errors if table/column doesn't exist yet (for update scripts)
            const preview = statement.substring(0, 60).replace(/\s+/g, ' ').replace(/\n/g, ' ');
            console.log(`⚠️  [${i + 1}/${statements.length}] ${preview}... (skipped - no data to update)`);
          } else {
            console.error(`❌ Error executing statement ${i + 1}:`, error.message);
            console.error('Statement preview:', statement.substring(0, 200));
            throw error;
          }
        }
      }
    }
    
    console.log('\n✅ All schemas executed successfully!');
    console.log('\n📊 Created/Updated Tables:');
    console.log('   ✓ leads');
    console.log('   ✓ enquiries');
    console.log('   ✓ user_activity');
    console.log('\n📊 Created:');
    console.log('   ✓ Indexes');
    console.log('   ✓ Functions');
    console.log('   ✓ Triggers');
    console.log('   ✓ Additional columns');
    
  } catch (error: any) {
    console.error('\n❌ Error running schema:', error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  } finally {
    await closePool();
  }
}

// Run the schema
runSchema();
