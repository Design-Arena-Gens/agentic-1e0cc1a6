'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

interface WorkoutEntry {
  id: string
  type: string
  duration: number
  calories: number
  date: string
}

interface Stats {
  totalWorkouts: number
  totalMinutes: number
  totalCalories: number
  avgDuration: number
}

export default function Home() {
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([])
  const [type, setType] = useState('')
  const [duration, setDuration] = useState('')
  const [calories, setCalories] = useState('')
  const [stats, setStats] = useState<Stats>({
    totalWorkouts: 0,
    totalMinutes: 0,
    totalCalories: 0,
    avgDuration: 0
  })

  useEffect(() => {
    const stored = localStorage.getItem('workouts')
    if (stored) {
      const parsed = JSON.parse(stored)
      setWorkouts(parsed)
      calculateStats(parsed)
    }
  }, [])

  const calculateStats = (data: WorkoutEntry[]) => {
    const totalWorkouts = data.length
    const totalMinutes = data.reduce((sum, w) => sum + w.duration, 0)
    const totalCalories = data.reduce((sum, w) => sum + w.calories, 0)
    const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0

    setStats({ totalWorkouts, totalMinutes, totalCalories, avgDuration })
  }

  const addWorkout = (e: React.FormEvent) => {
    e.preventDefault()
    if (!type || !duration || !calories) return

    const newWorkout: WorkoutEntry = {
      id: Date.now().toString(),
      type,
      duration: parseInt(duration),
      calories: parseInt(calories),
      date: new Date().toLocaleDateString()
    }

    const updated = [newWorkout, ...workouts]
    setWorkouts(updated)
    localStorage.setItem('workouts', JSON.stringify(updated))
    calculateStats(updated)

    setType('')
    setDuration('')
    setCalories('')
  }

  const deleteWorkout = (id: string) => {
    const updated = workouts.filter(w => w.id !== id)
    setWorkouts(updated)
    localStorage.setItem('workouts', JSON.stringify(updated))
    calculateStats(updated)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>Fitness Tracker</h1>
          <p>Track your workouts</p>
        </header>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{stats.totalWorkouts}</div>
            <div className={styles.statLabel}>Workouts</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{stats.totalMinutes}</div>
            <div className={styles.statLabel}>Minutes</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{stats.totalCalories}</div>
            <div className={styles.statLabel}>Calories</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{stats.avgDuration}</div>
            <div className={styles.statLabel}>Avg Duration</div>
          </div>
        </div>

        <form className={styles.form} onSubmit={addWorkout}>
          <input
            type="text"
            placeholder="Workout type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={styles.input}
          />
          <input
            type="number"
            placeholder="Duration (min)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className={styles.input}
          />
          <input
            type="number"
            placeholder="Calories"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Add Workout
          </button>
        </form>

        <div className={styles.workouts}>
          {workouts.length === 0 ? (
            <div className={styles.empty}>No workouts yet. Add your first one!</div>
          ) : (
            workouts.map((workout) => (
              <div key={workout.id} className={styles.workoutCard}>
                <div className={styles.workoutHeader}>
                  <h3>{workout.type}</h3>
                  <button
                    onClick={() => deleteWorkout(workout.id)}
                    className={styles.deleteButton}
                  >
                    ×
                  </button>
                </div>
                <div className={styles.workoutDetails}>
                  <span>{workout.duration} min</span>
                  <span>•</span>
                  <span>{workout.calories} cal</span>
                  <span>•</span>
                  <span>{workout.date}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
