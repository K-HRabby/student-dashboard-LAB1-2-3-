import type { Student } from '../types'
import { DEFAULT_AVATAR } from './avatars'

export const initialStudents: Student[] = [
  { id: 1001, name: 'Ayesha Rahman', avatar: DEFAULT_AVATAR, gpa: 3.85, major: 'Computer Science', courses: ['React', 'Algorithms', 'Databases'] },
  { id: 1002, name: 'Tanvir Hasan', avatar: DEFAULT_AVATAR, gpa: 3.42, major: 'Software Engineering', courses: ['Testing', 'React'] },
  { id: 1003, name: 'Nusrat Jahan', avatar: DEFAULT_AVATAR, gpa: 3.67, major: 'Data Science', courses: ['Python', 'Statistics', 'ML'] },
  { id: 1004, name: 'Rafiul Islam', avatar: DEFAULT_AVATAR, gpa: 3.91, major: 'Computer Engineering', courses: ['Networks', 'Embedded'] },
  { id: 1005, name: 'Farhana Akter', avatar: DEFAULT_AVATAR, gpa: 3.15, major: 'Information Systems', courses: ['Web Tech', 'Databases'] },
  { id: 1006, name: 'Imran Chowdhury', avatar: DEFAULT_AVATAR, gpa: 2.98, major: 'Computer Science', courses: ['Operating Systems', 'Networks'] },
]
