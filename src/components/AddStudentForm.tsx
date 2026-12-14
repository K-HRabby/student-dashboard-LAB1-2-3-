import { useCallback, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import Notification from './Notification'
import { useStudentContext } from '../context/StudentContext'
import { DEFAULT_AVATAR } from '../data/avatars'
import { readImageAsDataUrl } from '../utils/readImage'
import type { Student } from '../types'

interface FormValues {
  name: string
  id: string
  major: string
  gpa: string
  courses: string
}

type FormErrors = Partial<Record<keyof FormValues | 'avatar', string>>

const emptyForm: FormValues = { name: '', id: '', major: '', gpa: '', courses: '' }

function AddStudentForm() {
  const { students, addStudent } = useStudentContext()
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')
  const [avatar, setAvatar] = useState(DEFAULT_AVATAR) // picture chosen from the computer
  const fileInputRef = useRef<HTMLInputElement>(null)

  const closeNotification = useCallback(() => setSuccessMessage(''), [])

  function validate(form: FormValues): FormErrors {
    const newErrors: FormErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Full name is required.'
    }

    if (!form.id.trim()) {
      newErrors.id = 'Student ID is required.'
    } else if (!/^\d+$/.test(form.id.trim())) {
      newErrors.id = 'Student ID must contain numbers only.'
    } else if (students.some((s) => s.id === Number(form.id))) {
      newErrors.id = 'This Student ID already exists.'
    }

    if (!form.major.trim()) {
      newErrors.major = 'Major is required.'
    }

    const gpa = Number(form.gpa)
    if (!form.gpa.trim()) {
      newErrors.gpa = 'GPA is required.'
    } else if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = 'GPA must be a number between 0 and 4.0.'
    }

    return newErrors
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // Clear this field's error while the user fixes it
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // Runs when a picture is chosen with the "Browse" button
  async function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) {
      setAvatar(DEFAULT_AVATAR)
      return
    }
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, avatar: 'Please choose an image file.' }))
      return
    }
    try {
      setAvatar(await readImageAsDataUrl(file))
      setErrors((prev) => ({ ...prev, avatar: undefined }))
    } catch {
      setErrors((prev) => ({ ...prev, avatar: 'This picture could not be loaded.' }))
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault() // stop the page from reloading

    const newErrors = validate(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // "React, Databases , ,ML" -> ['React', 'Databases', 'ML'] (no blanks, no duplicates)
    const courses = [...new Set(values.courses.split(',').map((c) => c.trim()).filter(Boolean))]

    const newStudent: Student = {
      id: Number(values.id),
      avatar,
      name: values.name.trim(),
      major: values.major.trim(),
      gpa: Number(values.gpa),
      courses,
    }

    addStudent(newStudent)
    setValues(emptyForm) // reset the form
    setAvatar(DEFAULT_AVATAR)
    if (fileInputRef.current) fileInputRef.current.value = '' // clear the chosen file
    setSuccessMessage(`${newStudent.name} was added successfully!`)
  }

  return (
    <section id="add-student" className="form-section">
      <h2 className="section-title">Add Student</h2>

      {successMessage && <Notification message={successMessage} onClose={closeNotification} />}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} className={errors.name ? 'input-error' : ''} />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="id">Student ID</label>
          <input id="id" name="id" inputMode="numeric" value={values.id} onChange={handleChange} className={errors.id ? 'input-error' : ''} />
          {errors.id && <p className="error-text">{errors.id}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="major">Major</label>
          <input id="major" name="major" value={values.major} onChange={handleChange} className={errors.major ? 'input-error' : ''} />
          {errors.major && <p className="error-text">{errors.major}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="gpa">GPA</label>
          <input id="gpa" name="gpa" inputMode="decimal" placeholder="0.00 – 4.00" value={values.gpa} onChange={handleChange} className={errors.gpa ? 'input-error' : ''} />
          {errors.gpa && <p className="error-text">{errors.gpa}</p>}
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="avatar">Avatar (optional)</label>
          <div className="avatar-picker">
            <img className="avatar-preview" src={avatar} alt="Avatar preview" />
            <input id="avatar" type="file" accept="image/*" ref={fileInputRef} onChange={handleAvatarChange} />
          </div>
          {errors.avatar && <p className="error-text">{errors.avatar}</p>}
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor="courses">Courses (comma-separated)</label>
          <input id="courses" name="courses" placeholder="React, Databases, Algorithms" value={values.courses} onChange={handleChange} />
        </div>

        <button type="submit" className="submit-button">
          Add Student
        </button>
      </form>
    </section>
  )
}

export default AddStudentForm
