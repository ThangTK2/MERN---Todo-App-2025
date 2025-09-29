import React from "react";
import { Card } from "./ui/card";
import { Circle } from "lucide-react";

const TaskEmptyState = ({ filter }) => {
  let title = "";
  let description = "";

  switch (filter) {
    case "active":
      title = "Không có nhiệm vụ nào đang làm.";
      description = "Thêm nhiệm vụ mới để bắt đầu công việc.";
      break;

    case "completed":
      title = "Chưa có nhiệm vụ nào hoàn thành.";
      description = "Hoàn thành một nhiệm vụ để thấy ở đây.";
      break;

    case "all":
    default:
      title = "Chưa có nhiệm vụ.";
      description = "Thêm nhiệm vụ đầu tiên vào để bắt đầu!";
      break;
  }

  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3">
        <Circle className="mx-auto size-12 text-muted-foreground" />
        <h3 className="font-medium text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </Card>
  );
};

export default TaskEmptyState;
