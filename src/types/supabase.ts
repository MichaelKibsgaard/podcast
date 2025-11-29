export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string | null
                    full_name: string | null
                    timezone: string | null
                    tone: string | null
                    voice_id: string | null
                    created_at: string
                }
                Insert: {
                    id: string
                    email?: string | null
                    full_name?: string | null
                    timezone?: string | null
                    tone?: string | null
                    voice_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    email?: string | null
                    full_name?: string | null
                    timezone?: string | null
                    tone?: string | null
                    voice_id?: string | null
                    created_at?: string
                }
            }
            moments: {
                Row: {
                    id: string
                    user_id: string
                    week_start: string
                    type: 'text' | 'voice' | 'photo' | 'system'
                    content: string | null
                    metadata: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    week_start: string
                    type: 'text' | 'voice' | 'photo' | 'system'
                    content?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    week_start?: string
                    type?: 'text' | 'voice' | 'photo' | 'system'
                    content?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
            }
            weekly_episodes: {
                Row: {
                    id: string
                    user_id: string
                    week_start: string
                    week_end: string
                    script: string | null
                    audio_url: string | null
                    duration_seconds: number | null
                    status: 'draft' | 'generating' | 'ready' | 'failed'
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    week_start: string
                    week_end: string
                    script?: string | null
                    audio_url?: string | null
                    duration_seconds?: number | null
                    status?: 'draft' | 'generating' | 'ready' | 'failed'
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    week_start?: string
                    week_end?: string
                    script?: string | null
                    audio_url?: string | null
                    duration_seconds?: number | null
                    status?: 'draft' | 'generating' | 'ready' | 'failed'
                    created_at?: string
                }
            }
        }
    }
}
