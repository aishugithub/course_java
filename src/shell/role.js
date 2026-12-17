// ============================================================
//  ROLE.JS — is the signed-in account a teacher account?
//
//  The mark lives only in the Sheet: Students tab, column "Role" = Teacher
//  (Code.gs). Sign-in and getProgress send it as student.role; the site never
//  sets it. No role (a student, a guest, or a backend that does not send one
//  yet) means the site behaves exactly as before.
//
//  A teacher account opens every gate (lesson and Crucible tabs, the lab's
//  "Code it"), shows what is switched off for students (tagged), and offers
//  every solution from the start. Each of these says on screen that it is
//  because this is a teacher account (TeacherBanner.jsx).
//
//  Used by: App.jsx (sets it), visibility.js, kit/Lesson.jsx,
//  kit/CodeExercise.jsx, lab/LabPage.jsx, lab/LabCode.jsx.
//  To copy into another Foothold course: this file + TeacherBanner.jsx.
// ============================================================

import { useSyncExternalStore } from 'react';
import { loadSession } from './session.js';

export const TEACHER_BANNER = 'Teacher account: all gates open, solutions shown';
export const TEACHER_REASON = 'Shown because this is a teacher account';
export const OFF_FOR_STUDENTS = 'Off for students';

export const roleOf = (student) =>
  student && String(student.role || '').trim().toLowerCase() === 'teacher' ? 'teacher' : '';

// Starts from the remembered sign-in, so a reload shows the right view at once.
let teacher = roleOf(loadSession()) === 'teacher';
const listeners = new Set();

export function setRoleFrom(student) {
  const next = roleOf(student) === 'teacher';
  if (next === teacher) return;
  teacher = next;
  listeners.forEach((f) => f());
}

export const isTeacher = () => teacher;

export function onRoleChange(f) { listeners.add(f); return () => listeners.delete(f); }

// React: true for a teacher account; re-renders when it changes.
export function useTeacher() {
  return useSyncExternalStore(onRoleChange, isTeacher);
}
