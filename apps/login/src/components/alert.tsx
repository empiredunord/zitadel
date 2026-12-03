import { clsx } from "clsx";
import { ReactNode } from "react";
import { AlertIcon, InfoIcon } from "./cas-icons";

type Props = {
  children: ReactNode;
  type?: AlertType;
};

export enum AlertType {
  ALERT,
  INFO,
}

// Come and Stay's Notification component (alert and info variants).
export function Alert({ children, type = AlertType.ALERT }: Props) {
  return (
    <div
      className={clsx("cas-notification", {
        "cas-notification-alert": type === AlertType.ALERT,
        "cas-notification-info": type === AlertType.INFO,
      })}
      role={type === AlertType.ALERT ? "alert" : "status"}
    >
      {type === AlertType.ALERT ? <AlertIcon /> : <InfoIcon />}
      <span>{children}</span>
    </div>
  );
}
