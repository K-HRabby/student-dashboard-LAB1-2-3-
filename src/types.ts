export interface Student {
  id: number
  name: string
  avatar: string // image URL: '/avatars/default.png' or a data URL from an uploaded picture
  gpa: number
  major: string
  courses: string[]
}

export type SortOption = 'default' | 'name' | 'gpa'
