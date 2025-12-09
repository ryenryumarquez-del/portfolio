import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://purriqesboidofjkxgpn.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1cnJpcWVzYm9pZG9mamt4Z3BuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNzg5OTgsImV4cCI6MjA4MDg1NDk5OH0.QKUM2LrWMoKxYe_1U7VGIGZF2VqjtZIc6NBG3AquJzw'

export const supabase = createClient(supabaseUrl, supabaseKey)