import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface User {
  id: string
  email: string
  name: string
  age: number
  personal_goal: string
  avatar_url?: string
  theme: string
  motivational_quote?: string
  created_at: string
}

export interface Task {
  id: string
  title: string
  description: string
  category: string
  duration: string
  coin_reward: number
  created_at: string
}

export interface MoodEntry {
  id: string
  user_id: string
  mood_score: number
  note?: string
  created_at: string
}

export interface Challenge {
  id: string
  title: string
  description: string
  creator_id: string
  deadline: string
  participants: number
  created_at: string
}

export interface LibraryItem {
  id: string
  title: string
  description: string
  type: "course" | "book" | "video" | "podcast"
  category: string
  duration?: string
  difficulty?: string
  price: number
  thumbnail_url?: string
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          age: number
          personal_goal: string
          avatar_url?: string
          theme: string
          motivational_quote?: string
          level: number
          happy_coins: number
          xp: number
          is_admin: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name: string
          age: number
          personal_goal: string
          avatar_url?: string
          theme?: string
          motivational_quote?: string
          level?: number
          happy_coins?: number
          xp?: number
          is_admin?: boolean
        }
        Update: {
          name?: string
          age?: number
          personal_goal?: string
          avatar_url?: string
          theme?: string
          motivational_quote?: string
          level?: number
          happy_coins?: number
          xp?: number
        }
      }
      tasks: {
        Row: {
          id: string
          title: string
          description: string
          duration: string
          category: string
          coin_reward: number
          created_at: string
        }
        Insert: {
          title: string
          description: string
          duration: string
          category: string
          coin_reward: number
        }
        Update: {
          title?: string
          description?: string
          duration?: string
          category?: string
          coin_reward?: number
        }
      }
      user_tasks: {
        Row: {
          id: string
          user_id: string
          task_id: string
          completed: boolean
          completed_at?: string
          created_at: string
        }
        Insert: {
          user_id: string
          task_id: string
          completed?: boolean
        }
        Update: {
          completed?: boolean
          completed_at?: string
        }
      }
      mood_entries: {
        Row: {
          id: string
          user_id: string
          mood_score: number
          note?: string
          created_at: string
        }
        Insert: {
          user_id: string
          mood_score: number
          note?: string
        }
        Update: {
          mood_score?: number
          note?: string
        }
      }
      meditations: {
        Row: {
          id: string
          title: string
          duration: string
          audio_url: string
          background_image: string
          description: string
          created_at: string
        }
        Insert: {
          title: string
          duration: string
          audio_url: string
          background_image: string
          description: string
        }
        Update: {
          title?: string
          duration?: string
          audio_url?: string
          background_image?: string
          description?: string
        }
      }
      community_challenges: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string
          deadline: string
          created_at: string
        }
        Insert: {
          user_id: string
          title: string
          description: string
          deadline: string
        }
        Update: {
          title?: string
          description?: string
          deadline?: string
        }
      }
      help_posts: {
        Row: {
          id: string
          user_id: string
          content: string
          anonymous: boolean
          created_at: string
        }
        Insert: {
          user_id: string
          content: string
          anonymous?: boolean
        }
        Update: {
          content?: string
        }
      }
      support_messages: {
        Row: {
          id: string
          post_id: string
          sender_id: string
          message: string
          anonymous: boolean
          created_at: string
        }
        Insert: {
          post_id: string
          sender_id: string
          message: string
          anonymous?: boolean
        }
        Update: {
          message?: string
        }
      }
      library_items: {
        Row: {
          id: string
          title: string
          type: string
          description: string
          url: string
          thumbnail: string
          category: string
          created_at: string
        }
        Insert: {
          title: string
          type: string
          description: string
          url: string
          thumbnail: string
          category: string
        }
        Update: {
          title?: string
          type?: string
          description?: string
          url?: string
          thumbnail?: string
          category?: string
        }
      }
    }
  }
}
