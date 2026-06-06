import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    // 1. Check if Supabase is configured
    if (!isSupabaseConfigured) {
      console.log("Supabase not configured. Mocking successful signup for demo.");
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return NextResponse.json(
        { 
          message: 'User created successfully (Demo Mode)', 
          user: { id: 'demo-user-id', email, user_metadata: { full_name: name } } 
        },
        { status: 201 }
      );
    }

    // 2. Attempt to create user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    if (error) {
      console.error('Supabase signup error:', error);
      
      // If the error is a connection error (like ENOTFOUND), fall back to mock for demo purposes
      // so the user doesn't get stuck.
      if (error.message && (error.message.includes('fetch failed') || error.message.includes('ENOTFOUND'))) {
        console.warn("Supabase connection failed. Falling back to demo mode.");
        return NextResponse.json(
          { 
            message: 'User created successfully (Fallback Demo Mode)', 
            user: { id: 'demo-user-id', email, user_metadata: { full_name: name } } 
          },
          { status: 201 }
        );
      }

      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { message: 'User created successfully', user: data.user },
      { status: 201 }
    );

  } catch (error) {
    console.error('Internal signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
