import { useEffect, useState } from "react";
import API from "../../services/api";
import "./activity.css";

import {
  PlusCircle,
  Pencil,
  Trash2,
  Clock3,
  CalendarDays,
  History,
} from "lucide-react";

function ActivityTimeline({ refresh }) {
  const [activities, setActivities] = useState([]);

  const fetchActivities = async () => {
    try {
      const res = await API.get("/activity");
      setActivities(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [refresh]);

  const getIcon = (action) => {
    switch (action) {
      case "Created":
        return <PlusCircle size={18} color="#16a34a" />;

      case "Updated":
        return <Pencil size={18} color="#eab308" />;

      case "Deleted":
        return <Trash2 size={18} color="#dc2626" />;

      default:
        return null;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="activity-card">
      <div className="activity-header">
        <History size={22} />
        <h2>Recent Activity</h2>
      </div>

      {activities.length === 0 ? (
        <p className="activity-empty">No activity yet.</p>
      ) : (
        activities.map((activity) => (
          <div key={activity._id} className="activity-item">
            <div className="activity-title">
              {getIcon(activity.action)}
              <span>{activity.action} Task</span>
            </div>

            <div className="activity-row">
              <Clock3 size={16} />
              <span>
                {activity.startTime} - {activity.endTime}
              </span>
            </div>

            <div className="activity-row">
              📌 {activity.task}
            </div>

            <div className="activity-row">
              <CalendarDays size={16} />
              <span>{formatDate(activity.createdAt)}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ActivityTimeline;