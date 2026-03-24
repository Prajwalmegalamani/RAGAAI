export type NotificationType = "alert" | "info" | "warning" | "success";

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  time: string;
  read: boolean;
  patientId?: string;
};
