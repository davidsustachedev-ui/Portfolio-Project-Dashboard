import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function GET() {
    const { data, error } = await supabase.from('projects').select('*')
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json(data)
}

export async function POST(request: Request) {
    const body = await request.json()
    const { title, description, github_url } = body
    const { data, error } = await supabase.from('projects').insert([{ title, description, github_url }])
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json(data)
}
export async function DELETE(request: Request) {
    const body = await request.json()
    const { id } = body
    const { data, error } = await supabase.from('projects').delete().eq('id', id)
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json(data)
}

export async function PUT(request: Request) {
    const body = await request.json()
    const { id, title, description, github_url } = body
    const { data, error } = await supabase.from('projects').update({ title, description, github_url }).eq('id', id)
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json(data)
}