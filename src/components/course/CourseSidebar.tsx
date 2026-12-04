"use client";

import { CoursePaymentCard } from "@/components/course/CoursePaymentCard";
import { LessonList } from "@/components/course/LessonList";
import { TeacherCard } from "@/components/course/TeacherCard";

export interface CourseSidebarProps {
  followed: boolean;
  setFollowed: (value: boolean) => void;
  notifications: boolean;
  setNotifications: (value: boolean) => void;
  selectedPayment: string;
  setSelectedPayment: (value: string) => void;
}

export function CourseSidebar({
  followed,
  setFollowed,
  notifications,
  setNotifications,
  selectedPayment,
  setSelectedPayment,
}: CourseSidebarProps) {
  return (
    <aside className="course-sidebar">
      <TeacherCard
        followed={followed}
        setFollowed={setFollowed}
        notifications={notifications}
        setNotifications={setNotifications}
      />
      <LessonList />
      <CoursePaymentCard
        selectedPayment={selectedPayment}
        setSelectedPayment={setSelectedPayment}
      />
    </aside>
  );
}
