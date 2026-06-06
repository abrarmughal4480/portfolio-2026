import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulate network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // 1. If Supabase is configured, try real auth
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 401 });
      }

      return NextResponse.json({ 
        message: 'Success!', 
        user: data.user 
      }, { status: 200 });
    }

    // 2. If NOT configured, use Mock Auth (Demo Mode)
    // Accept ANY credentials for demo purposes to prevent confusion
    console.log('Demo Mode: Logging in with', email);
    
    return NextResponse.json({ 
      message: 'Demo Login Success', 
      user: { 
        id: 'demo-user-123',
        email: email,
        role: 'demo_user' 
      } 
    }, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
