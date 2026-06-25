export const fetchNotifications = async () => {
  const res = await fetch("http://192.168.53.50:5000/notifications");
  return res.json();
};